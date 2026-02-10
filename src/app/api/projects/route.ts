import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { ProjectsTable, ProjectImagesTable } from '@/db/schema';
import { eq, and, desc, sql } from 'drizzle-orm';
// types/project.ts
export interface Project {
  id: string;
  slug: string;
  title: string;
  description: string;
  featuredImage: string;
  images: string[];
  furniture: string[];
  photographer: string | null;
  stylist: string | null;
  location: string | null;
  category: 'APARTMENT' | 'HOUSE' | 'VILLA' | 'TOWNHOUSE' | 'PENTHOUSE' | 'COMMERCIAL' | 'OTHER';
  fullDescription: string | null;
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  isFeatured: boolean;
  featuredOrder: number | null;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
  publishedAt: Date | null;
}

// GET published projects for users
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const slug = searchParams.get('slug');
    const category = searchParams.get('category');
    const featured = searchParams.get('featured');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '12');

    // For single project
    if (slug) {
      const [project] = await db
        .select()
        .from(ProjectsTable)
        .where(
          and(
            eq(ProjectsTable.slug, slug),
            eq(ProjectsTable.status, 'PUBLISHED')
          )
        )
        .limit(1) as [Project | undefined];

      if (!project) {
        return NextResponse.json(
          { error: 'Project not found' },
          { status: 404 }
        );
      }

      // Get detailed images
      const detailedImages = await db
        .select()
        .from(ProjectImagesTable)
        .where(eq(ProjectImagesTable.projectId, project.id))
        .orderBy(ProjectImagesTable.order);

      return NextResponse.json({
        success: true,
        data: {
          ...project,
          images: project.images as string[], // Type assertion
          detailedImages,
        },
      });
    }

    // For listing projects
    const offset = (page - 1) * limit;
    
    // Build conditions
    const conditions = [eq(ProjectsTable.status, 'PUBLISHED')];
    
    if (category) {
      const validCategories = ['APARTMENT', 'HOUSE', 'VILLA', 'TOWNHOUSE', 'PENTHOUSE', 'COMMERCIAL', 'OTHER'] as const;
      if (validCategories.includes(category as typeof validCategories[number])) {
        conditions.push(eq(ProjectsTable.category, category as typeof validCategories[number]));
      }
    }
    
    if (featured === 'true') conditions.push(eq(ProjectsTable.isFeatured, true));

    // Get projects with type casting
    const projects = await db
      .select({
        id: ProjectsTable.id,
        slug: ProjectsTable.slug,
        title: ProjectsTable.title,
        description: ProjectsTable.description,
        featuredImage: ProjectsTable.featuredImage,
        images: ProjectsTable.images,
        furniture: ProjectsTable.furniture,
        photographer: ProjectsTable.photographer,
        stylist: ProjectsTable.stylist,
        location: ProjectsTable.location,
        category: ProjectsTable.category,
        isFeatured: ProjectsTable.isFeatured,
        createdAt: ProjectsTable.createdAt,
        publishedAt: ProjectsTable.publishedAt,
      })
      .from(ProjectsTable)
      .where(and(...conditions))
      .orderBy(desc(ProjectsTable.createdAt))
      .limit(limit)
      .offset(offset) as Array<{
        id: string;
        slug: string;
        title: string;
        description: string;
        featuredImage: string;
        images: unknown;
        furniture: string[];
        photographer: string | null;
        stylist: string | null;
        location: string | null;
        category: string;
        isFeatured: boolean;
        createdAt: Date;
        publishedAt: Date | null;
      }>;

    // Get total count
    const countQuery = await db
      .select({ count: sql<number>`count(*)` })
      .from(ProjectsTable)
      .where(and(...conditions));

    const total = Number(countQuery[0]?.count || 0);
    const totalPages = Math.ceil(total / limit);

    // Cast images to string array
    const typedProjects = projects.map(project => ({
      ...project,
      images: project.images as string[],
    }));

    return NextResponse.json({
      success: true,
      data: typedProjects,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    });
  } catch (error) {
    console.error('Public GET error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch projects' },
      { status: 500 }
    );
  }
}