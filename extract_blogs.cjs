const fs = require('fs');

const html = fs.readFileSync('blog.html', 'utf8');

const regex = /<div class="blog-2">[\s\S]*?<img src="([^"]+)"[\s\S]*?alt="([^"]+)"[\s\S]*?<div class="blog-details">[\s\S]*?<a href="([^"]+)".*?>([^<]+)<\/a>[\s\S]*?<p>([^<]+)<\/p>[\s\S]*?<a href="[^"]+" class="read-more"/g;

let match;
const blogs = [];
while ((match = regex.exec(html)) !== null) {
    blogs.push({
        image: match[1],
        title: match[4].trim(),
        link: match[3],
        excerpt: match[5].trim()
    });
}

// Right column - Latest blogs
const latestRegex = /<div class="blog-1">[\s\S]*?<img src="([^"]+)"[\s\S]*?alt="([^"]+)"[\s\S]*?<div class="blog-details">[\s\S]*?<a href="([^"]+)".*?>([^<]+)<\/a>[\s\S]*?<p>([^<]+)<\/p>/g;
const latestBlogs = [];
let matchLatest;
while ((matchLatest = latestRegex.exec(html)) !== null) {
    latestBlogs.push({
        image: matchLatest[1],
        title: matchLatest[4].trim(),
        link: matchLatest[3],
        excerpt: matchLatest[5].trim()
    });
}

console.log(JSON.stringify({ main: blogs, latest: latestBlogs }, null, 2));
