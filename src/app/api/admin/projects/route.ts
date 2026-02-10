import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { ProjectsTable, ProjectImagesTable } from '@/db/schema';
import { eq, and, desc, sql } from 'drizzle-orm';
import { auth } from '@/auth'; // Make sure this path is correct

const ProjectStatus = {  DRAFT: 'DRAFT',
  PUBLISHED: 'PUBLISHED',
  ARCHIVED: 'ARCHIVED',
} as const;

const ProjectCategory = {  APARTMENT: 'APARTMENT',
  HOUSE: 'HOUSE',
  VILLA: 'VILLA',
  TOWNHOUSE: 'TOWNHOUSE',
  PENTHOUSE: 'PENTHOUSE',
  COMMERCIAL: 'COMMERCIAL',
  OTHER: 'OTHER',
} as const;

type ProjectStatus = typeof ProjectStatus[keyof typeof ProjectStatus];
type ProjectCategory = typeof ProjectCategory[keyof typeof ProjectCategory];

// Extended type for images with metadata
interface ImageData {
  url: string;
  altText?: string;
  order?: number;
}

// Helper to validate admin access
async function validateAdmin() {
  try {
    const session = await auth();
    if (!session?.user) {
      return null;
    }
    
    // Check if user has admin role
    const user = session.user as any;
    if (user.role !== 'ADMIN') {
      return null;
    }
    
    return user;
  } catch (error) {
    console.error('Auth validation error:', error);
    return null;
  }
}

// Type definitions for request bodies
interface CreateProjectBody {
  action: 'create';
  slug: string;
  title: string;
  description: string;
  featuredImage: string;
  images?: ImageData[];
  furniture?: string[];
  photographer?: string;
  stylist?: string;
  location?: string;
  category?: ProjectCategory;
  fullDescription?: string;
  status?: ProjectStatus;
  isFeatured?: boolean;
}

interface UpdateProjectBody {
  action: 'update';
  id: string;
  slug?: string;
  title?: string;
  description?: string;
  featuredImage?: string;
  images?: ImageData[];
  furniture?: string[];
  photographer?: string;
  stylist?: string;
  location?: string;
  category?: ProjectCategory;
  fullDescription?: string;
  status?: ProjectStatus;
  isFeatured?: boolean;
}

interface DeleteProjectBody {
  action: 'delete';
  id: string;
}

type RequestBody = CreateProjectBody | UpdateProjectBody | DeleteProjectBody;

// GET all projects (for admin panel)
export async function GET(request: NextRequest) {
  try {
    const user = await validateAdmin();
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized - Admin access required' },
        { status: 401 }
      );
    }

    const searchParams = request.nextUrl.searchParams;
    const status = searchParams.get('status') as ProjectStatus | null;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '50');

    // Validate pagination
    if (page < 1) {
      return NextResponse.json(
        { error: 'Page must be greater than 0' },
        { status: 400 }
      );
    }

    if (limit < 1 || limit > 100) {
      return NextResponse.json(
        { error: 'Limit must be between 1 and 100' },
        { status: 400 }
      );
    }

    const offset = (page - 1) * limit;

    // Build where conditions
    const conditions = [];
    if (status && Object.values(ProjectStatus).includes(status)) {
      conditions.push(eq(ProjectsTable.status, status));
    }

    // Get projects with total count in a single transaction
    const [projects, countResult] = await Promise.all([
      db
        .select()
        .from(ProjectsTable)
        .where(conditions.length > 0 ? and(...conditions) : undefined)
        .orderBy(desc(ProjectsTable.createdAt))
        .limit(limit)
        .offset(offset),
        
      db
        .select({ count: sql<number>`count(*)` })
        .from(ProjectsTable)
        .where(conditions.length > 0 ? and(...conditions) : undefined)
    ]);

    const total = Number(countResult[0]?.count || 0);

    return NextResponse.json({
      success: true,
      data: projects,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Admin GET error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch projects' },
      { status: 500 }
    );
  }
}

// POST - Handle create, update, delete operations
export async function POST(request: NextRequest) {
  try {
    const user = await validateAdmin();
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized - Admin access required' },
        { status: 401 }
      );
    }

    const body = await request.json() as RequestBody;
    const { action } = body;
    
    switch (action) {
      case 'create':
        return await createProject(body as CreateProjectBody, user.id);
      case 'update':
        return await updateProject(body as UpdateProjectBody, user.id);
      case 'delete':
        return await deleteProject(body as DeleteProjectBody, user.id);
      default:
        return NextResponse.json(
          { error: 'Invalid action. Use create, update, or delete' },
          { status: 400 }
        );
    }
  } catch (error) {
    console.error('Admin POST error:', error);
    
    // Handle specific errors
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: 'Invalid JSON body' },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { error: 'Operation failed' },
      { status: 500 }
    );
  }
}

// PUT method for individual project updates
export async function PUT(request: NextRequest) {
  try {
    const user = await validateAdmin();
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized - Admin access required' },
        { status: 401 }
      );
    }

    const body = await request.json();
    if (!body.id) {
      return NextResponse.json(
        { error: 'Project ID is required' },
        { status: 400 }
      );
    }

    return await updateProject({ ...body, action: 'update' }, user.id);
  } catch (error) {
    console.error('Admin PUT error:', error);
    return NextResponse.json(
      { error: 'Failed to update project' },
      { status: 500 }
    );
  }
}

// DELETE method for project deletion
export async function DELETE(request: NextRequest) {
  try {
    const user = await validateAdmin();
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized - Admin access required' },
        { status: 401 }
      );
    }

    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json(
        { error: 'Project ID is required' },
        { status: 400 }
      );
    }

    return await deleteProject({ action: 'delete', id }, user.id);
  } catch (error) {
    console.error('Admin DELETE error:', error);
    return NextResponse.json(
      { error: 'Failed to delete project' },
      { status: 500 }
    );
  }
}

// Helper function to save images to ProjectImagesTable
async function saveImagesToSeparateTable(projectId: string, images: ImageData[]) {
  if (!images || images.length === 0) {
    return [];
  }

  const imageRecords = images.map((img, index) => ({
    projectId,
    url: img.url,
    altText: img.altText || '',
    order: img.order !== undefined ? img.order : index,
    createdAt: new Date(),
  }));

  // Insert images into ProjectImagesTable
  return await db
    .insert(ProjectImagesTable)
    .values(imageRecords)
    .returning();
}

// Helper functions
async function createProject(body: CreateProjectBody, userId: string) {
  const { 
    slug, 
    title, 
    description, 
    featuredImage, 
    images = [], 
    furniture = [], 
    photographer = '', 
    stylist = '', 
    location = '', 
    category = 'APARTMENT', 
    fullDescription = '', 
    status = 'DRAFT', 
    isFeatured = false 
  } = body;

  // Validation
  if (!slug || !title || !description || !featuredImage) {
    return NextResponse.json(
      { error: 'Missing required fields: slug, title, description, featuredImage' },
      { status: 400 }
    );
  }

  // Validate slug format
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return NextResponse.json(
      { error: 'Slug must contain only lowercase letters, numbers, and hyphens' },
      { status: 400 }
    );
  }

  // Validate status
  if (!Object.values(ProjectStatus).includes(status)) {
    return NextResponse.json(
      { error: 'Invalid status value' },
      { status: 400 }
    );
  }

  // Validate category
  if (!Object.values(ProjectCategory).includes(category)) {
    return NextResponse.json(
      { error: 'Invalid category value' },
      { status: 400 }
    );
  }

  // Check if slug exists
  const existing = await db
    .select({ id: ProjectsTable.id })
    .from(ProjectsTable)
    .where(eq(ProjectsTable.slug, slug))
    .limit(1);

  if (existing.length > 0) {
    return NextResponse.json(
      { error: 'Project with this slug already exists' },
      { status: 409 }
    );
  }

  // Prepare publishedAt
  const publishedAt = status === 'PUBLISHED' ? new Date() : null;

  // Extract just the URLs for the ProjectsTable.images JSON array
  const imageUrls = images.map(img => img.url);

  // Create project
  const [project] = await db
    .insert(ProjectsTable)
    .values({
      slug,
      title,
      description,
      featuredImage,
      images: imageUrls, // Store just URLs as JSON array
      furniture,
      photographer,
      stylist,
      location,
      category,
      fullDescription,
      status,
      isFeatured,
      featuredOrder: null,
      createdBy: userId,
      publishedAt,
      createdAt: new Date(),
      updatedAt: new Date(),
    })
    .returning();

  // Save images to separate table with metadata
  if (images.length > 0) {
    await saveImagesToSeparateTable(project.id, images);
  }

  // Fetch the project with its images from ProjectImagesTable
  const projectImages = await db
    .select()
    .from(ProjectImagesTable)
    .where(eq(ProjectImagesTable.projectId, project.id))
    .orderBy(ProjectImagesTable.order);

  return NextResponse.json({
    success: true,
    message: 'Project created successfully',
    data: {
      ...project,
      detailedImages: projectImages,
    },
  }, { status: 201 });
}

async function updateProject(body: UpdateProjectBody, userId: string) {
  const { id, ...updateData } = body;
  
  if (!id) {
    return NextResponse.json(
      { error: 'Project ID is required for update' },
      { status: 400 }
    );
  }

  // Check if project exists
  const [existing] = await db
    .select()
    .from(ProjectsTable)
    .where(eq(ProjectsTable.id, id))
    .limit(1);

  if (!existing) {
    return NextResponse.json(
      { error: 'Project not found' },
      { status: 404 }
    );
  }

  // Validate status if provided
  if (updateData.status && !Object.values(ProjectStatus).includes(updateData.status)) {
    return NextResponse.json(
      { error: 'Invalid status value' },
      { status: 400 }
    );
  }

  // Validate category if provided
  if (updateData.category && !Object.values(ProjectCategory).includes(updateData.category)) {
    return NextResponse.json(
      { error: 'Invalid category value' },
      { status: 400 }
    );
  }

  // Handle slug change
  if (updateData.slug && updateData.slug !== existing.slug) {
    // Validate slug format
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(updateData.slug)) {
      return NextResponse.json(
        { error: 'Slug must contain only lowercase letters, numbers, and hyphens' },
        { status: 400 }
      );
    }

    const duplicate = await db
      .select({ id: ProjectsTable.id })
      .from(ProjectsTable)
      .where(eq(ProjectsTable.slug, updateData.slug))
      .limit(1);

    if (duplicate.length > 0) {
      return NextResponse.json(
        { error: 'Project with this slug already exists' },
        { status: 409 }
      );
    }
  }

  // Handle publishedAt for status changes
  const updatePayload: any = { ...updateData };
  
  // If images are being updated, handle them separately
  if (updateData.images !== undefined) {
    // Extract just URLs for ProjectsTable
    updatePayload.images = updateData.images.map(img => img.url);
    
    // Delete existing images from ProjectImagesTable and insert new ones
    await db
      .delete(ProjectImagesTable)
      .where(eq(ProjectImagesTable.projectId, id));

    // Save new images to ProjectImagesTable
    if (updateData.images.length > 0) {
      await saveImagesToSeparateTable(id, updateData.images);
    }
  }

  if (updateData.status === 'PUBLISHED' && existing.status !== 'PUBLISHED') {
    updatePayload.publishedAt = new Date();
  } else if (updateData.status && updateData.status !== 'PUBLISHED') {
    updatePayload.publishedAt = null;
  }

  // Add updated timestamp
  updatePayload.updatedAt = new Date();

  // Update project
  const [updated] = await db
    .update(ProjectsTable)
    .set(updatePayload)
    .where(eq(ProjectsTable.id, id))
    .returning();

  // Fetch updated images
  const projectImages = await db
    .select()
    .from(ProjectImagesTable)
    .where(eq(ProjectImagesTable.projectId, id))
    .orderBy(ProjectImagesTable.order);

  return NextResponse.json({
    success: true,
    message: 'Project updated successfully',
    data: {
      ...updated,
      detailedImages: projectImages,
    },
  });
}

async function deleteProject(body: DeleteProjectBody, userId: string) {
  const { id } = body;
  
  if (!id) {
    return NextResponse.json(
      { error: 'Project ID is required for deletion' },
      { status: 400 }
    );
  }

  // Check if project exists
  const [existing] = await db
    .select({ id: ProjectsTable.id })
    .from(ProjectsTable)
    .where(eq(ProjectsTable.id, id))
    .limit(1);

  if (!existing) {
    return NextResponse.json(
      { error: 'Project not found' },
      { status: 404 }
    );
  }

  // Delete project (cascade will delete related images from ProjectImagesTable)
  await db
    .delete(ProjectsTable)
    .where(eq(ProjectsTable.id, id));

  return NextResponse.json({
    success: true,
    message: 'Project deleted successfully',
  });
}