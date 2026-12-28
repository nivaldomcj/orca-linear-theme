// Compare this file across the Linear themes.
interface Issue {
  id: string;
  title: string;
  estimate: number | null;
}

const config = { baseUrl: 'https://example.com', timeout: 5000, debug: true };

export class IssueClient {
  constructor(private readonly path: string) {}

  async find(id: string): Promise<Issue | null> {
    const response = await fetch(`${config.baseUrl}/${this.path}/${id}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  }
}
