import { execFileSync } from "node:child_process";

export interface GitCommit {
	hash: string;
	shortHash: string;
	subject: string;
	timestamp: Date;
}

const fieldSeparator = "\u001f";
const recordSeparator = "\u001e";

/**
 * 读取当前分支可达的 Git 提交，供首页贡献热力图使用。
 * 源码包不包含 Git 历史时返回空列表，不阻断站点构建。
 */
export function getGitCommits(): GitCommit[] {
	try {
		const output = execFileSync("git", ["log", "HEAD", "--format=%H%x1f%aI%x1f%s%x1e"], {
			cwd: process.cwd(),
			encoding: "utf8",
			stdio: ["ignore", "pipe", "ignore"]
		});

		return output
			.split(recordSeparator)
			.map(record => record.trim())
			.filter(Boolean)
			.map(record => {
				const [hash, timestamp, ...subjectParts] = record.split(fieldSeparator);
				return {
					hash,
					shortHash: hash.slice(0, 7),
					subject: subjectParts.join(fieldSeparator),
					timestamp: new Date(timestamp)
				};
			})
			.filter(commit => commit.hash && !Number.isNaN(commit.timestamp.getTime()));
	} catch {
		return [];
	}
}
