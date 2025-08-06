import fetch from 'node-fetch';
import * as cheerio from 'cheerio';
import Parser from 'rss-parser';

export interface NewsArticle {
  id: string;
  title: string;
  url: string;
  description: string;
  publishedAt: Date;
  source: string;
  category: string;
  imageUrl?: string;
}

class NewsScraper {
  private rssParser = new Parser({
    customFields: {
      item: ['description', 'content:encoded', 'media:thumbnail']
    }
  });

  // Programming-related RSS feeds
  private feedUrls = {
    techcrunch: 'https://techcrunch.com/category/startups/feed/',
    wired: 'https://www.wired.com/feed/tag/ai/rss',
    hackernews: 'https://hnrss.org/frontpage',
    devto: 'https://dev.to/feed',
    github: 'https://github.blog/feed/',
    stackoverflow: 'https://stackoverflow.blog/feed/'
  };

  // Keywords for filtering programming-related content
  private programmingKeywords = [
    'programming', 'coding', 'algorithm', 'data structure', 'competitive programming',
    'icpc', 'contest', 'hackathon', 'developer', 'software', 'tech', 'computer science',
    'leetcode', 'codeforces', 'hackerrank', 'coding interview', 'software engineering',
    'ai', 'machine learning', 'javascript', 'python', 'java', 'c++', 'web development'
  ];

  private isRelevant(title: string, description: string): boolean {
    const text = (title + ' ' + description).toLowerCase();
    return this.programmingKeywords.some(keyword => 
      text.includes(keyword.toLowerCase())
    );
  }

  async scrapeNews(): Promise<NewsArticle[]> {
    const allArticles: NewsArticle[] = [];

    for (const [source, feedUrl] of Object.entries(this.feedUrls)) {
      try {
        const feed = await this.rssParser.parseURL(feedUrl);
        
        const articles = feed.items
          .filter(item => item.title && item.link && 
            this.isRelevant(item.title, item.contentSnippet || item.description || ''))
          .slice(0, 5) // Limit to 5 articles per source
          .map(item => ({
            id: `${source}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            title: item.title!,
            url: item.link!,
            description: this.cleanDescription(item.contentSnippet || item.description || ''),
            publishedAt: item.pubDate ? new Date(item.pubDate) : new Date(),
            source: source.charAt(0).toUpperCase() + source.slice(1),
            category: this.categorizeArticle(item.title!, item.contentSnippet || ''),
            imageUrl: this.extractImageUrl(item)
          }));

        allArticles.push(...articles);
      } catch (error) {
        console.error(`Error scraping ${source}:`, error);
      }
    }

    // Sort by date and return recent articles
    return allArticles
      .sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime())
      .slice(0, 20); // Return top 20 most recent articles
  }

  private cleanDescription(description: string): string {
    // Remove HTML tags and limit length
    const text = description.replace(/<[^>]*>/g, '').trim();
    return text.length > 200 ? text.substring(0, 200) + '...' : text;
  }

  private categorizeArticle(title: string, description: string): string {
    const text = (title + ' ' + description).toLowerCase();
    
    if (text.includes('contest') || text.includes('icpc') || text.includes('competitive')) {
      return 'competitive-programming';
    }
    if (text.includes('algorithm') || text.includes('data structure')) {
      return 'algorithms';
    }
    if (text.includes('interview') || text.includes('leetcode')) {
      return 'interview-prep';
    }
    if (text.includes('ai') || text.includes('machine learning')) {
      return 'ai-ml';
    }
    if (text.includes('web') || text.includes('frontend') || text.includes('backend')) {
      return 'web-development';
    }
    
    return 'general-programming';
  }

  private extractImageUrl(item: any): string | undefined {
    // Try to extract image from various RSS fields
    if (item['media:thumbnail'] && item['media:thumbnail']['$'] && item['media:thumbnail']['$'].url) {
      return item['media:thumbnail']['$'].url;
    }
    
    // Try to extract from content
    if (item['content:encoded']) {
      const $ = cheerio.load(item['content:encoded']);
      const img = $('img').first();
      if (img.length > 0) {
        return img.attr('src');
      }
    }
    
    return undefined;
  }

  // Get live contest information from multiple platforms
  async getLiveContests(): Promise<any[]> {
    try {
      // This would normally fetch from multiple contest platforms
      // For now, returning mock data structure
      return [
        {
          platform: 'Codeforces',
          title: 'Codeforces Round #918 (Div. 2)',
          startTime: new Date(Date.now() + 3600000), // 1 hour from now
          duration: 7200, // 2 hours in seconds
          url: 'https://codeforces.com/contests',
          participants: 15234,
          status: 'upcoming'
        },
        {
          platform: 'LeetCode',
          title: 'Weekly Contest 379',
          startTime: new Date(Date.now() + 86400000), // 1 day from now
          duration: 5400, // 1.5 hours
          url: 'https://leetcode.com/contest/',
          participants: 8567,
          status: 'upcoming'
        }
      ];
    } catch (error) {
      console.error('Error fetching live contests:', error);
      return [];
    }
  }
}

export const newsScraper = new NewsScraper();