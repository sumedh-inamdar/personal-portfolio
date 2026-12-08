import React from 'react';

export default function ExtLink({
  url,
  title
}: {
  url: string;
  title: string;
}) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label="External Link"
      className="active:opacity-65 transition-opacity">
      <span className="text-blue font-medium hover:underline">{title}</span>
    </a>
  );
}
