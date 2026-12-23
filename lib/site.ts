// Every engine, best known first, with a URL that manydb opens. color: its logo. mark: the letters shown in place of a
// logo for the engines Simple Icons has none for (it dropped Microsoft's, Oracle's and Amazon's marks at their request);
// put a logo in public/logos and give it a slug to replace them. A logo file is one path, so that it can be used as a
// mask and drawn in dots (components/Dots.tsx).
export type Engine = { name: string; slug?: string; mark?: string; color: string; url: string }
export const ENGINES: Engine[] = [
  { name: 'PostgreSQL', slug: 'postgresql', color: '#6d8fe8', url: 'postgresql://user:password@localhost:5432/shop' },
  { name: 'MySQL', slug: 'mysql', color: '#5d97c9', url: 'mysql://user:password@localhost:3306/shop' },
  { name: 'MariaDB', slug: 'mariadb', color: '#c98a5f', url: 'mariadb://user:password@localhost:3306/shop' },
  { name: 'SQLite', slug: 'sqlite', color: '#4fa3d1', url: 'sqlite:///path/to/shop.db' },
  { name: 'Redis', slug: 'redis', color: '#ff5a4e', url: 'redis://user:password@localhost:6379/0' },
  { name: 'SQL Server', mark: 'SQL', color: '#e06b72', url: 'sqlserver://user:password@localhost:1433/shop' },
  { name: 'Oracle', mark: 'ORA', color: '#f0584c', url: 'oracle://user:password@localhost:1521/FREEPDB1' },
  { name: 'MongoDB', slug: 'mongodb', color: '#5fbf5a', url: 'mongodb://user:password@localhost:27017/shop' },
  { name: 'ClickHouse', slug: 'clickhouse', color: '#f5d63d', url: 'clickhouse://user:password@localhost:9000/shop' },
  { name: 'DuckDB', slug: 'duckdb', color: '#fff000', url: 'duckdb:///path/to/shop.duckdb' },
  { name: 'Snowflake', slug: 'snowflake', color: '#29b5e8', url: 'snowflake://USER@myorg-myaccount/ANALYTICS?warehouse=COMPUTE_WH' },
  { name: 'BigQuery', slug: 'googlebigquery', color: '#669df6', url: 'bigquery:///my-project?dataset=analytics' },
  { name: 'Redshift', slug: 'amazonredshift', color: '#a47cff', url: 'redshift://user:password@host:5439/shop' },
  { name: 'Athena', mark: 'ATH', color: '#a58cf0', url: 'athena:///weblogs?region=eu-west-1&workgroup=primary' },
  { name: 'DynamoDB', slug: 'amazondynamodb', color: '#7d8cf0', url: 'dynamodb:///?region=eu-west-1&profile=work' },
  { name: 'Cassandra', slug: 'apachecassandra', color: '#4fb3d9', url: 'cassandra://user:password@localhost:9042/shop' },
  { name: 'Elasticsearch', slug: 'elasticsearch', color: '#3fbfb0', url: 'elasticsearch://elastic:PASSWORD@localhost:9200' },
  { name: 'InfluxDB', slug: 'influxdb', color: '#22adf6', url: 'influxdb://user:PASSWORD@localhost:8086/telegraf' },
  { name: 'CockroachDB', slug: 'cockroachlabs', color: '#8f6bff', url: 'cockroachdb://user:password@localhost:26257/shop' },
  { name: 'SingleStore', slug: 'singlestore', color: '#c77dff', url: 'singlestore://user:password@localhost:3306/shop' },
  { name: 'Turso', slug: 'turso', color: '#4ff8d2', url: 'turso://:TOKEN@shop-myorg.turso.io' },
  { name: 'libSQL', mark: 'lib', color: '#7d9bf0', url: 'libsql://127.0.0.1:8080' },
  { name: 'Cloudflare D1', slug: 'cloudflare', color: '#f38020', url: 'd1://:TOKEN@ACCOUNT_ID/shop' },
  { name: 'Greenplum', slug: 'greenplum', color: '#8fcf3c', url: 'greenplum://user:password@localhost:5432/shop' },
  { name: 'Vertica', slug: 'vertica', color: '#9db4ff', url: 'vertica://user:password@localhost:5433/shop' },
]

export const GH = 'https://github.com/manydb/engine'
// The pages on GitHub: https://manydb.github.io/docs/ is not published yet. Switch both when it is.
export const DOCS = 'https://github.com/manydb/docs/tree/main/content/docs'
export const MCP_DOCS = 'https://github.com/manydb/docs/blob/main/content/docs/automation/mcp-server.md'
export const BREW = 'brew install manydb/tap/manydb'
// Where this page is served, for the canonical address, the preview picture and the sitemap. Set it when building
// for a host: SITE_URL=https://example.com npm run build. Without it those three are left out.
export const SITE = process.env.SITE_URL?.replace(/\/+$/, '')
