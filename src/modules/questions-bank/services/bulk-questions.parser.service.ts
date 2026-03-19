import csv from "csv-parser";
import { Readable } from "stream";

export interface ParsedQuestion {
    questionText: string;
    marks: number;
    negativeMarks: number;
    explanation?: string;
    options: {
        text: string;
        isCorrect: boolean;
    }[];
}

export class BulkQuestionParserService {

    static async parse(
        file: Express.Multer.File
    ): Promise<ParsedQuestion[]> {

        const { buffer, mimetype } = file;

        if (mimetype.includes("csv")) {
            return this.parseCSV(buffer);
        }

        if (mimetype.includes("json")) {
            return this.parseJSON(buffer);
        }

        throw new Error("Unsupported file format");
    }

    // ---------------- CSV ----------------
    private static parseCSV(buffer: Buffer): Promise<ParsedQuestion[]> {
        return new Promise((resolve, reject) => {
            const results: ParsedQuestion[] = [];

            Readable.from(buffer)
                .pipe(csv({ trim: true } as any))
                .on("data", (row) => {
                    results.push(this.normalizeRow(row));
                })
                .on("end", () => resolve(results))
                .on("error", reject);
        });
    }

    // ---------------- JSON ----------------
    private static parseJSON(buffer: Buffer): ParsedQuestion[] {
        const parsed = JSON.parse(buffer.toString());

        if (!Array.isArray(parsed)) {
            throw new Error("JSON must be an array");
        }

        return parsed.map(this.normalizeRow);
    }

    // ---------------- Normalizer ----------------
    private static normalizeRow(row: any): ParsedQuestion {

        const correctIndex = Number(row.correctOptions) - 1;

        const options = [
            row.option1,
            row.option2,
            row.option3,
            row.option4,
        ]
            .filter((opt) => opt !== undefined && opt !== "")
            .map((opt: string, index: number) => ({
                text: String(opt),
                isCorrect: index === correctIndex,
            }));

        return {
            questionText: String(row.questionText).trim(),
            marks: Number(row.marks ?? 1),
            negativeMarks: Number(row.negativeMarks ?? 0),
            explanation: row.explanation ? String(row.explanation) : "",
            options,
        };
    }
}