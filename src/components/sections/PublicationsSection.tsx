import React from "react";
import { PORTFOLIO_DATA, type PublicationItem } from "@/data/portfolio-data";

function formatAuthors(authors: string, boldTarget = "L. Islam") {
  const parts = authors.split(boldTarget);
  if (parts.length === 1) return <span>{authors}</span>;
  return (
    <>
      {parts.map((part, i) => (
        <React.Fragment key={i}>
          {i > 0 && <b>{boldTarget}</b>}
          {part}
        </React.Fragment>
      ))}
    </>
  );
}

function PubList({ items }: { items: PublicationItem[] }) {
  return (
    <ul className="pubs">
      {items.map((pub, idx) => (
        <li key={pub.id ?? idx}>
          <div className="pub-top">
            <span className="pub-authors">{formatAuthors(pub.authors, pub.boldAuthor || "L. Islam")}</span>
            {pub.tag && <span className="chip">{pub.tag}</span>}
          </div>
          <span className="t">{pub.title}</span>
          <span className="venue">{pub.venue}</span>
          {pub.doiUrl && (
            <a className="pub-link" href={pub.doiUrl} target="_blank" rel="noopener noreferrer">
              {pub.doiDisplay || pub.doiUrl.replace(/^https?:\/\//, "")}
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

export function PublicationsSection() {
  const { publications, profile } = PORTFOLIO_DATA;

  return (
    <section className="block" id="publications">
      <div className="wrap grid">
        <h2 className="label">Publications</h2>
        <div>
          {publications.underReview && publications.underReview.length > 0 && (
            <>
              <h3 className="pubgroup">Under review</h3>
              <PubList items={publications.underReview} />
            </>
          )}

          {publications.published && publications.published.length > 0 && (
            <>
              <h3 className="pubgroup">Published and accepted</h3>
              <PubList items={publications.published} />
            </>
          )}

          <p className="more">
            <a
              href={profile.socialLinks.scholar}
              target="_blank"
              rel="noopener noreferrer"
            >
              Full list on Google Scholar
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
