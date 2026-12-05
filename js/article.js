
'use strict';

const params = new URLSearchParams(window.location.search);
const articleId = Number(params.get('id'));

// Fetch article data
async function fetchArticle() {
    try {
        const response = await fetch('./data/pressReleases.json');
        const articles = await response.json();

        const contentResponse = await fetch('./data/articleContent.json');
        const articleContent = await contentResponse.json();

        const selectedArticle = articles.find(
            article => article.id === articleId
        );

        const selectedContent = articleContent[articleId];

        renderArticle(selectedArticle, selectedContent);

    } catch (error) {
        console.error('Error fetching article:', error);
    }
}

// Render article
function renderArticle(article, articleContent) {
    document.getElementById('article_title').textContent = article.title;
    document.getElementById('article_excerpt').textContent = article.excerpt;
    document.getElementById('article_type').textContent = article.type;
    document.getElementById('article_image').src = article.imageUrl;
    document.title = `${article.title} | Wildlife Explorer`;
    document.getElementById('article_image').alt = article.title;

    const contentBox = document.getElementById('article_content');

    articleContent.content.forEach(paragraph => {
        const p = document.createElement('p');
        p.textContent = paragraph;
        contentBox.appendChild(p);
    });

    document.getElementById('article_source').href = articleContent.sourceUrl; }

// Initialize article
fetchArticle();
