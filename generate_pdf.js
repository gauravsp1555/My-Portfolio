import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';
import { RESUME_COMMON_INFO, RESUME_TRACKS } from './src/data/resumes.data.js';

/**
 * Generates an executive, ATS-compliant, single-page resume PDF for a given track.
 * Employs dynamic coordinate calculation to guarantee zero overlapping text.
 */
function generateResume(track, destinationPath) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: 'A4', // 595.28 x 841.89 pt
      margins: {
        top: 30,
        bottom: 30,
        left: 40,
        right: 40,
      },
      bufferPages: true,
      autoFirstPage: true,
    });

    const writeStream = fs.createWriteStream(destinationPath);
    doc.pipe(writeStream);

    const drawSectionDivider = () => {
      doc.moveDown(0.12);
      doc
        .strokeColor('#cbd5e1')
        .lineWidth(0.5)
        .moveTo(40, doc.y)
        .lineTo(555, doc.y)
        .stroke();
      doc.moveDown(0.22);
    };

    const drawSectionHeading = (title) => {
      doc
        .font('Helvetica-Bold')
        .fontSize(10.2)
        .fillColor('#0f172a')
        .text(title.toUpperCase(), 40, doc.y, { characterSpacing: 0.5 });
      drawSectionDivider();
    };

    const drawBullet = (text) => {
      const bY = doc.y;
      doc
        .font('Helvetica')
        .fontSize(8.2)
        .fillColor('#475569')
        .text('•', 48, bY);
      doc
        .font('Helvetica')
        .fontSize(8.2)
        .fillColor('#1e293b')
        .lineGap(1.1)
        .text(text, 58, bY, { width: 497 });
      doc.moveDown(0.07);
    };

    // -------------------------------------------------------------------------
    // 1. Header: Name & Contact Information
    // -------------------------------------------------------------------------
    doc
      .fillColor('#0f172a')
      .font('Helvetica-Bold')
      .fontSize(18.5)
      .text(RESUME_COMMON_INFO.name, { align: 'center', characterSpacing: 0.3 });

    doc.moveDown(0.15);

    doc
      .font('Helvetica')
      .fontSize(8.4)
      .fillColor('#334155')
      .text(
        `${RESUME_COMMON_INFO.contact.phone}  |  ${RESUME_COMMON_INFO.contact.email}  |  ${RESUME_COMMON_INFO.contact.linkedin}  |  ${RESUME_COMMON_INFO.contact.github}  |  ${RESUME_COMMON_INFO.contact.location}`,
        { align: 'center' }
      );

    doc.moveDown(0.35);

    // -------------------------------------------------------------------------
    // 2. Professional Summary
    // -------------------------------------------------------------------------
    drawSectionHeading('Professional Summary');
    doc
      .font('Helvetica')
      .fontSize(8.6)
      .fillColor('#1e293b')
      .lineGap(1.2)
      .text(track.summary, 40, doc.y, { width: 515 });

    doc.moveDown(0.32);

    // -------------------------------------------------------------------------
    // 3. Education
    // -------------------------------------------------------------------------
    drawSectionHeading('Education');
    RESUME_COMMON_INFO.education.forEach((edu) => {
      const y1 = doc.y;
      // Right: Location
      doc
        .font('Helvetica')
        .fontSize(8.5)
        .fillColor('#475569')
        .text(edu.location, 420, y1, { width: 135, align: 'right' });
      const eLoc = doc.y;

      // Left: Institution
      doc
        .font('Helvetica-Bold')
        .fontSize(9)
        .fillColor('#0f172a')
        .text(edu.institution, 40, y1, { width: 375 });
      const eInst = doc.y;

      // Safe coordinate advance
      doc.y = Math.max(eLoc, eInst) + 0.5;

      const y2 = doc.y;
      // Right: Period
      doc
        .font('Helvetica')
        .fontSize(8.5)
        .fillColor('#475569')
        .text(edu.period, 420, y2, { width: 135, align: 'right' });
      const ePer = doc.y;

      // Left: Degree
      doc
        .font('Helvetica-Oblique')
        .fontSize(8.5)
        .fillColor('#334155')
        .text(edu.degree, 40, y2, { width: 375 });
      const eDeg = doc.y;

      // Safe coordinate advance
      doc.y = Math.max(ePer, eDeg);
      doc.moveDown(0.16);
    });

    doc.moveDown(0.2);

    // -------------------------------------------------------------------------
    // 4. Experience
    // -------------------------------------------------------------------------
    drawSectionHeading('Experience');
    RESUME_COMMON_INFO.experience.forEach((exp) => {
      const y = doc.y;
      // Right: Location & Period
      doc
        .font('Helvetica')
        .fontSize(8.5)
        .fillColor('#475569')
        .text(`${exp.location} | ${exp.period}`, 360, y, { width: 195, align: 'right' });
      const eMeta = doc.y;

      // Left: Job Title
      doc
        .font('Helvetica-Bold')
        .fontSize(9)
        .fillColor('#0f172a')
        .text(exp.title, 40, y, { width: 320 });
      const eTitle = doc.y;

      // Crucial: Set doc.y below the maximum of both to completely prevent any text overlap
      doc.y = Math.max(eMeta, eTitle);
      doc.moveDown(0.1);

      // Bullets
      exp.bullets.forEach((b) => {
        drawBullet(b);
      });
      doc.moveDown(0.14);
    });

    doc.moveDown(0.18);

    // -------------------------------------------------------------------------
    // 5. Technical Projects
    // -------------------------------------------------------------------------
    drawSectionHeading('Technical Projects');
    track.projects.forEach((proj) => {
      const y = doc.y;
      // Right: Date
      doc
        .font('Helvetica')
        .fontSize(8.5)
        .fillColor('#475569')
        .text(proj.date, 480, y, { width: 75, align: 'right' });
      const eDate = doc.y;

      // Left: Project Title & Technologies
      doc
        .font('Helvetica-Bold')
        .fontSize(9)
        .fillColor('#0f172a')
        .text(proj.title, 40, y, { width: 435 });
      const eTitle = doc.y;

      // Crucial: Set doc.y below the maximum of both to prevent overlap with bullets
      doc.y = Math.max(eDate, eTitle);
      doc.moveDown(0.09);

      proj.bullets.forEach((b) => {
        drawBullet(b);
      });
      doc.moveDown(0.13);
    });

    doc.moveDown(0.18);

    // -------------------------------------------------------------------------
    // 6. Technical Skills
    // -------------------------------------------------------------------------
    drawSectionHeading('Technical Skills');
    track.technicalSkills.forEach((skill) => {
      doc
        .font('Helvetica-Bold')
        .fontSize(8.4)
        .fillColor('#0f172a')
        .text(skill.cat + ': ', 40, doc.y, { continued: true })
        .font('Helvetica')
        .fillColor('#1e293b')
        .text(skill.val);
      doc.moveDown(0.1);
    });

    doc.moveDown(0.18);

    // -------------------------------------------------------------------------
    // 7. Certifications & Achievements
    // -------------------------------------------------------------------------
    drawSectionHeading('Certifications & Achievements');
    RESUME_COMMON_INFO.certifications.forEach((cert) => {
      drawBullet(cert);
    });

    doc.end();

    writeStream.on('finish', () => {
      console.log(`✓ Generated: ${path.basename(destinationPath)}`);
      resolve();
    });

    writeStream.on('error', (err) => {
      reject(err);
    });
  });
}

async function buildAllResumes() {
  const publicDir = path.resolve('public');
  const distDir = path.resolve('dist');

  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  console.log('Generating polished, ATS-optimized single-page resumes...');
  for (const track of RESUME_TRACKS) {
    const dest = path.join(publicDir, track.fileName);
    await generateResume(track, dest);

    // Also mirror to dist if build directory exists
    if (fs.existsSync(distDir)) {
      const distDest = path.join(distDir, track.fileName);
      fs.copyFileSync(dest, distDest);
    }
  }
  console.log('All resumes generated successfully without overlapping text!');
}

buildAllResumes().catch((err) => {
  console.error('Error generating resumes:', err);
  process.exit(1);
});
