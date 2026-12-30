import { getCollection } from 'astro:content';

/** All the articles, in the order that each one asks for. */
export const getPosts = async () => (await getCollection('blog')).sort((a, b) => a.data.order - b.data.order);
