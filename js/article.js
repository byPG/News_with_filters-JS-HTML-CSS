'use strict';

const params = new URLSearchParams(window.location.search);
const articleId = Number(params.get('id'));

console.log(articleId);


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

        console.log(selectedArticle);
        console.log(selectedContent);

        renderArticle(selectedArticle);

    } catch (error) {
        console.error('Error fetching article:', error);
    }
}


function renderArticle(article) {
    document.getElementById('article_title').textContent = article.title;
    document.getElementById('article_excerpt').textContent = article.excerpt;
    document.getElementById('article_type').textContent = article.type;
    document.getElementById('article_image').src = article.imageUrl;
}


fetchArticle();