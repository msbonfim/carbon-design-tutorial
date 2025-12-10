'use client';
import { useEffect, useState } from 'react';
import { Octokit } from '@octokit/core';
import { Link, Grid, Column } from '@carbon/react';
import RepoTable from '@/Components/RepoTable';

const headers = [
  { key: 'name', header: 'Name' },
  { key: 'createdAt', header: 'Created' },
  { key: 'updatedAt', header: 'Updated' },
  { key: 'issueCount', header: 'Open Issues' },
  { key: 'stars', header: 'Stars' },
  { key: 'links', header: 'Links' },
];

const octokitClient = new Octokit({});

const LinkList = ({ url, homepageUrl }) => (
  <ul style={{ display: 'flex' }}>
    <li>
      <Link href={url}>GitHub</Link>
    </li>
    {homepageUrl && (
      <li>
        <span>&nbsp;|&nbsp;</span>
        <Link href={homepageUrl}>Homepage</Link>
      </li>
    )}
  </ul>
);

const getRowItems = (rows) =>
  rows.map((row) => ({
    ...row,
    key: row.id,
    id: row.id.toString(),
    stars: row.stargazers_count,
    issueCount: row.open_issues_count,
    createdAt: new Date(row.created_at).toLocaleDateString(),
    updatedAt: new Date(row.updated_at).toLocaleDateString(),
    links: <LinkList url={row.html_url} homepageUrl={row.homepage} />,
  }));

export default function RepoPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState();
  const [rows, setRows] = useState([]);

  useEffect(() => {
    async function getCarbonRepos() {
      try {
        const res = await octokitClient.request('GET /orgs/{org}/repos', {
          org: 'carbon-design-system',
          per_page: 75,
          sort: 'updated',
          direction: 'desc',
        });

        if (res.status === 200) {
          setRows(getRowItems(res.data));
        } else {
          setError('Error obtaining repository data');
        }
      } catch (err) {
        setError('Error obtaining repository data');
      } finally {
        setLoading(false);
      }
    }

    getCarbonRepos();
  }, []);

  if (loading) {
    return 'Loading...';
  }

  if (error) {
    return `Error! ${error}`;
  }

  return (
    <Grid className="repo-page">
      <Column lg={16} md={8} sm={4} className="repo-page__r1">
        <RepoTable headers={headers} rows={rows} />
      </Column>
    </Grid>
  );
}