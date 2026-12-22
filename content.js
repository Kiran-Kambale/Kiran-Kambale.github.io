// Edit this file to update the site. Leave a value "" to hide its button.
const C = {
 resume: "", // e.g. "assets/resume.pdf"
 photo: "",  // e.g. "assets/profile.jpg"
 email: "",
 github: "https://github.com/Kiran-Kambale",
 linkedin: "https://www.linkedin.com/in/kiran-kambale-69b963188",
 skills: [
  ["High availability and replication", "Patroni, etcd, Pgpool-II, PgBouncer, Streaming replication, Logical replication, SymmetricDS CDC", "HAProxy"],
  ["Backup and recovery", "pgBackRest, WAL-G, Point-in-time recovery", "pg_basebackup, pg_dump, pg_dumpall, pg_upgrade"],
  ["Performance and monitoring", "EXPLAIN ANALYZE, pg_stat_statements, pgBadger", "pg_stat_activity, pg_repack, Grafana, Prometheus, Zabbix, Nagios"],
  ["Cloud and infrastructure", "AWS RDS, Azure Database for PostgreSQL, CloudNativePG", "AWS EC2 and EBS, Docker, Kubernetes, Zalando operator, Terraform"],
  ["Databases and development", "PostgreSQL 9–17", "SQL Server, MongoDB, SQL, PL/pgSQL, Python, Bash, postgres_fdw, redis_fdw"]
 ],
 jobs: [
  ["PostgreSQL Database Engineer, Production Support", "CYBERTEC PostgreSQL Services and Support · May 2025 to present", ["L2/L3 production support across multiple customer environments.", "Resolved 100+ production incidents within SLA.", "Improved mean incident resolution time by 30% through structured troubleshooting and root cause analysis.", "Diagnosed performance, replication, availability and backup or recovery issues."]],
  ["Database Administrator", "Chinmay Finlease Limited", ["Primary PostgreSQL DBA in a financial services company.", "Handled upgrades, high availability, backup strategy and performance troubleshooting.", "Supported database reliability and data integrity."]],
  ["Junior Database Administrator", "Shreeyansh DB Software Pvt Ltd", ["PostgreSQL administration for multiple client environments.", "Built practical experience in troubleshooting, monitoring and maintenance."]]
 ],
 projects: [
  {n:"DB Incident Replay", s:"Released, v1.0.0", d:"A flight recorder and investigation workspace. It records PostgreSQL activity as evidence so an incident can be reconstructed afterwards. Diagnostics are read-only.", f:["Root and direct blocker graph","Evidence timeline with visible gaps","Replication, vacuum and XID analysis","Markdown and JSON reports"], t:"Python, FastAPI, psycopg, PostgreSQL, Docker", u:"https://github.com/Kiran-Kambale/postgresql-incident-intelligence", flow:"Detect, collect, correlate, investigate"},
  {n:"PostgreSQL Incident Intelligence", s:"Local MVP, v0.3.0", d:"A local-first evidence collector that samples a live database through a read-only session and produces an incident report.", f:["Samples live database activity","Detects a small set of conditions","Stores snapshots in SQLite","Docker Compose setup with PostgreSQL"], t:"Python, FastAPI, psycopg, SQLite, Docker", u:"https://github.com/Kiran-Kambale/DB-Incident-Replay", flow:"Sample, store, detect, report"},
  {n:"PGOS: PostgreSQL Optimized Operating System", s:"Ongoing initiative", d:"Exploring operating system optimisation for PostgreSQL on established Linux distributions.", f:["PostgreSQL-focused OS tuning"], t:"Linux, PostgreSQL"},
  {n:"AIDB: Autonomous / Alternative Database", s:"Research", d:"Independent research into alternative database architecture and implementation.", f:["Architecture exploration"], t:"Rust"}
 ],
 // Add a note: ["Folder" or "Folder/Subfolder", title, page name]
 notes: [
  ["PostgreSQL administration","PostgreSQL notes","postgresql"],
  ["PostgreSQL administration/Upgrades","PostgreSQL upgrade guide","postgresql_upgrade_guide"],
  ["Backup and recovery","pgBackRest document","pgBackRest_Document"],
  ["SQL and other databases","SQL notes","sql"],
  ["SQL and other databases","MongoDB notes","mongodb"]
 ].map(([f,t,p])=>[f,t,`https://pgsql-sphinx-docs.readthedocs.io/en/latest/${p}.html`])
};
