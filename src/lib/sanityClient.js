import { createClient } from '@sanity/client';

const hasProjectId = !!import.meta.env.PUBLIC_SANITY_PROJECT_ID;

export const client = hasProjectId
  ? createClient({
      projectId: import.meta.env.PUBLIC_SANITY_PROJECT_ID,
      dataset: import.meta.env.PUBLIC_SANITY_DATASET || 'production',
      apiVersion: '2026-05-27',
      useCdn: true,
    })
  : null;

export async function getCourses() {
  if (!client) return [];
  try {
    return await client.fetch(`*[_type == "course"]{ "id": id.current, title, description, duration, price, category }`);
  } catch (error) {
    console.error('Error fetching courses from Sanity:', error);
    return [];
  }
}

export async function getBlogPosts() {
  if (!client) return [];
  try {
    return await client.fetch(`*[_type == "post"]{ "id": id.current, title, excerpt, date, author, readTime }`);
  } catch (error) {
    console.error('Error fetching blog posts from Sanity:', error);
    return [];
  }
}

