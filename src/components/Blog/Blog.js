import React from "react";
import { AiOutlineRead } from "react-icons/ai";
import { BsArrowUpRight } from "react-icons/bs";

const articles = [
  {
    title: "AgentEye: Making an AI Agent’s Every Move Visible with OpenTelemetry and SigNoz",
    description:
      "Exploring how OpenTelemetry and SigNoz can make an AI agent’s actions observable and easier to understand.",
    url: "https://salmaan-m.hashnode.dev/agenteye-making-an-ai-agent-s-every-move-visible-with-opentelemetry-and-signoz",
    category: "AI OBSERVABILITY",
  },
  {
    title: "My AI Woke Up in Vegas with No Memory, So I Built It a Brain",
    description:
      "A look at building memory for an AI agent so it can carry useful context from one interaction to the next.",
    url: "https://salmaan-m.hashnode.dev/my-ai-woke-up-in-vegas-with-no-memory-so-i-built-it-a-brain",
    category: "AI ENGINEERING",
  },
];

function Blog() {
  return (
    <main className="blog-page">
      <div className="blog-content">
        <header className="blog-header">
          <p className="section-kicker">NOTES FROM THE BUILD</p>
          <h1 className="blog-title">MY <span>BLOG</span></h1>
          <p className="blog-intro">
            Writing about the things I’m learning, building, and exploring across software and AI.
          </p>
        </header>

        <section className="blog-grid" aria-label="Published blog posts">
          {articles.map((article, index) => (
            <article className="blog-card" key={article.url}>
              <div className="blog-card-top">
                <span className="blog-card-number">{String(index + 1).padStart(2, "0")}</span>
                <AiOutlineRead aria-hidden="true" />
              </div>
              <p className="blog-category">{article.category}</p>
              <h2>{article.title}</h2>
              <p className="blog-description">{article.description}</p>
              <a href={article.url} target="_blank" rel="noreferrer">
                Read on Hashnode <BsArrowUpRight aria-hidden="true" />
              </a>
            </article>
          ))}
        </section>

        <p className="blog-coming-soon">
          <span aria-hidden="true">✦</span> More articles coming soon
        </p>
      </div>
    </main>
  );
}

export default Blog;
