import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export function generateWeeklyReport(report) {

    const doc = new jsPDF();

    doc.setFontSize(22);
    doc.text("AI Project Management Weekly Report", 14, 20);

    doc.setFontSize(12);

    doc.text(
        `Executive Summary: ${report.executive_summary}`,
        14,
        35,
        {
            maxWidth: 180,
        }
    );

    autoTable(doc, {

        startY: 55,

        head: [["Metric", "Value"]],

        body: [

            ["Completed Projects", report.completed],

            ["Planning Projects", report.planning],

            ["Projects In Progress", report.progress],

            ["High Priority Projects", report.high_priority],

            ["Project Health", report.health],

        ],

    });

    const startY = doc.lastAutoTable.finalY + 15;

    doc.text("AI Recommendations", 14, startY);

    report.recommendations.forEach((item, index) => {

        doc.text(
            `• ${item}`,
            18,
            startY + 10 + index * 8
        );

    });

    doc.save("Weekly_Report.pdf");

}