import pg from 'pg';

const pool = new pg.Pool({
  host: "168.119.64.101",
  port: 5432,
  database: "shyle879",
  user: "shyle879",
  password: "mhYwv0VQC8NF3ioX9ZJ5mBazV",
  ssl: false,
});

async function seedApplication() {
  const client = await pool.connect();
  try {
    console.log("Seeding sample job application into PostgreSQL...");

    const samplePdfBuffer = Buffer.from(
      `%PDF-1.4
1 0 obj <</Type /Catalog /Pages 2 0 R>> endobj
2 0 obj <</Type /Pages /Kids [3 0 R] /Count 1>> endobj
3 0 obj <</Type /Page /Parent 2 0 R /Resources <<>> /MediaBox [0 0 612 792] /Contents 4 0 R>> endobj
4 0 obj <</Length 68>> stream
BT
/F1 12 Tf
72 712 TD
(Applicant Resume - Senior Testing Engineer) Tj
ET
endstream endobj
xref
0 5
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000223 00000 n 
trailer <</Size 5 /Root 1 0 R>>
startxref
341
%%EOF`
    );

    const fileId = "resume_test_" + Date.now();
    const filename = `${Date.now()}_resume_senior_engineer.pdf`;
    const bucketId = "resumes";
    const mimeType = "application/pdf";
    const size = samplePdfBuffer.length;
    const url = `/api/storage/files/${bucketId}/${filename}`;

    await client.query(
      `INSERT INTO storage_files (id, bucket_id, filename, original_name, mime_type, size, data)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON CONFLICT (id) DO NOTHING`,
      [fileId, bucketId, filename, "Resume_Senior_Engineer.pdf", mimeType, size, samplePdfBuffer]
    );

    // Insert sample job application
    await client.query(
      `INSERT INTO job_applications (job_title, applicant_name, email, phone, resume_file_id, resume_url, message)
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [
        "Senior Relay Testing Engineer",
        "Rahul Sharma",
        "rahul.sharma@example.com",
        "+91 9876543210",
        fileId,
        url,
        "Experience: 5-8 years\nAddress: Indiranagar, Bengaluru, Karnataka - 560038\nSpecialist in ISA DRTS64 and RDSO Relay testing."
      ]
    );

    console.log("SUCCESS: Sample job application with PDF resume inserted into PostgreSQL!");
  } finally {
    client.release();
    await pool.end();
  }
}

seedApplication();
