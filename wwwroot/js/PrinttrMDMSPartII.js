$(document).ready(function () {

    console.log("MD/MS Part-II TR Loaded");

    // =====================================================
    // API BASE URL - LOCAL + LIVE
    // =====================================================

    const API_BASE_URL = (
        window.ApiBaseUrl ||
        "https://nia.universityapi.dcstechnosis.com/"
    ).replace(/\/+$/, "");

    const API_URL =
        (API_BASE_URL.endsWith("/api")
            ? API_BASE_URL
            : API_BASE_URL + "/api") +
        "/Result/GetTabulationRegisterResultReportMDMSPartII";

    console.log("TR API URL:", API_URL);

    const examName =
        "MD/MS Ayurveda Part IInd (Batch-2023) Mains Examination- 2026";

    const courses = [
        "AGAD TANTRA",
        "AYURVEDA SAMHITA  EVAM SIDDHANT",
        "DRAVYAGUNA VIGYANA",
        "KAUMARABHRITYA - BALAROGA",
        "KAYACHIKITSA",
        "KRIYA SHARIRA",
        "PANCHAKARMA",
        "PRASUTI EVAM STREE ROGA",
        "RACHANA SHARIRA",
        "RASA SHASTRA EVAM BHAISHAJYA KALPANA",
        "ROGA NIDANA EVAM VIKRITI VIGYANA",
        "SHALAKYA TANTRA (DISEASES OF EYE, EAR  NOSE, THROAT, HEAD, NECK, ORAL AND DENTISTRY)",
        "SHALYA (GENERAL SURGERY)",
        "SWASTHAVRITTA"
    ];

    // =====================================================
    // COMMON FUNCTIONS
    // =====================================================

    function getValue(obj, pascal, camel) {

        if (!obj) return null;

        if (obj[pascal] !== undefined) return obj[pascal];
        if (obj[camel] !== undefined) return obj[camel];

        const key = Object.keys(obj).find(function (x) {
            return x.toLowerCase() === pascal.toLowerCase();
        });

        return key ? obj[key] : null;
    }

    function safe(value) {

        if (value === null || value === undefined) return "";

        return String(value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    function fmtMark(value) {

        if (value === null || value === undefined || value === "") {
            return "-";
        }

        const num = Number(value);

        if (!Number.isNaN(num)) {
            return String(Math.round(num));
        }

        return safe(value);
    }

    function displayValue(value) {

        if (value === null || value === undefined || value === "") {
            return "-";
        }

        return safe(value);
    }

    function hasValue(value) {

        if (value === null || value === undefined || value === "") {
            return false;
        }

        const str = String(value).trim();

        return str !== "" && str !== "0" && str !== "-";
    }

    // =====================================================
    // EXAM DROPDOWN
    // =====================================================

    $("#ExamId").html(
        '<option value="">Select Exam</option>' +
        `<option value="${safe(examName)}">${safe(examName)}</option>`
    );

    // =====================================================
    // EXAM CHANGE
    // =====================================================

    $("#ExamId").change(function () {

        $("#courseId").html('<option value="">Select Course</option>');
        $("#part").html('<option value="">Select Part</option>');
        $("#BatchId").html('<option value="">Select Batch</option>');

        if ($(this).val()) {

            courses.forEach(function (course) {

                $("#courseId").append(
                    $("<option>", {
                        value: course,
                        text: course
                    })
                );
            });
        }
    });

    // =====================================================
    // COURSE CHANGE
    // =====================================================

    $("#courseId").change(function () {

        $("#part").html('<option value="">Select Part</option>');
        $("#BatchId").html('<option value="">Select Batch</option>');

        if ($(this).val()) {
            $("#part").append('<option value="Part-II">Part-II</option>');
        }
    });

    // =====================================================
    // PART CHANGE
    // =====================================================

    $("#part").change(function () {

        $("#BatchId").html('<option value="">Select Batch</option>');

        if ($(this).val()) {
            $("#BatchId").append('<option value="2023">2023</option>');
        }
    });

    // =====================================================
    // GENERATE TR
    // =====================================================

    $("#btnGenerateTR").click(function () {

        const selectedExam = $("#ExamId").val();
        const selectedCourse = $("#courseId").val();
        const selectedPart = $("#part").val();
        const selectedBatch = $("#BatchId").val();

        if (!selectedExam || !selectedCourse ||
            !selectedPart || !selectedBatch) {

            alert("Please select Exam Name, Course, Part and Batch.");
            return;
        }

        $("#trResultBody").html(
            '<tr><td colspan="18">Loading students...</td></tr>'
        );

        $.ajax({

            url: API_URL,
            type: "GET",

            data: {
                examName: selectedExam,
                courseName: selectedCourse,
                part: selectedPart,
                batch: selectedBatch
            },

            success: function (response) {

                $("#trResultBody").empty();

                if (!response || response.length === 0) {

                    $("#trResultBody").html(
                        '<tr><td colspan="18">No student records found.</td></tr>'
                    );

                    return;
                }

                // =====================================================
                // GROUP STUDENTS
                // =====================================================

                const studentGroups = new Map();

                response.forEach(function (item) {

                    const roll = getValue(item, "RollNumber", "rollNumber");
                    const enrollment = getValue(item, "EnrollmentNumber", "enrollmentNumber");
                    const serial = getValue(item, "SerialNo", "serialNo");

                    const groupKey = roll || enrollment || serial;

                    if (!studentGroups.has(groupKey)) {
                        studentGroups.set(groupKey, []);
                    }

                    studentGroups.get(groupKey).push(item);
                });

                // =====================================================
                // SUBJECT ORDER
                // =====================================================

                const order = {
                    "MD-1": 1,
                    "MD-2": 2,
                    "MD-3": 3,
                    "MD-4": 4,
                    "PR": 5
                };

                let html = "";
                let studentIndex = 0;

                // =====================================================
                // RENDER STUDENTS - 18 COLUMN OLD TR FORMAT
                // =====================================================

                studentGroups.forEach(function (rows) {

                    rows.sort(function (a, b) {

                        const aType = getValue(a, "SubjectCodeType", "subjectCodeType");
                        const bType = getValue(b, "SubjectCodeType", "subjectCodeType");

                        return (order[aType] || 99) - (order[bType] || 99);
                    });

                    const first = rows[0];
                    const rowspan = rows.length;

                    studentIndex++;

                    rows.forEach(function (s, rowIndex) {

                        const isFirst = rowIndex === 0;
                        const isLast = rowIndex === rows.length - 1;

                        let rowClass = "";

                        if (isFirst) rowClass += "candidate-row ";
                        if (isLast) rowClass += "group-end";

                        html += `<tr class="${rowClass.trim()}">`;

                        // =====================================================
                        // COLUMN 1, 2, 3
                        // S.NO / STUDENT DETAILS / ATTEMPT
                        // =====================================================

                        if (isFirst) {

                            const serialNo =
                                getValue(first, "SerialNo", "serialNo") || studentIndex;

                            const rollNumber =
                                getValue(first, "RollNumber", "rollNumber");

                            const enrollmentNumber =
                                getValue(first, "EnrollmentNumber", "enrollmentNumber");

                            const candidateName =
                                getValue(first, "CandidateName", "candidateName");

                            const fatherName =
                                getValue(first, "FatherName", "fatherName");

                            const attempt =
                                getValue(first, "Attempt", "attempt");

                            html += `
                                <td rowspan="${rowspan}" class="border-r">
                                    ${safe(serialNo)}
                                </td>

                                <td rowspan="${rowspan}" class="roll-cell border-r">
                                    <div>Roll No: ${displayValue(rollNumber)}</div>
                                    <div>Enrollment No: ${displayValue(enrollmentNumber)}</div>
                                    <div>Candidate Name: ${displayValue(candidateName)}</div>
                                    <div>Father's Name: ${displayValue(fatherName)}</div>
                                </td>

                                <td rowspan="${rowspan}" class="border-r">
                                    ${displayValue(attempt)}
                                </td>
                            `;
                        }

                        // =====================================================
                        // COLUMN 4 - SUBJECT
                        // =====================================================

                        const subjectAppearing =
                            getValue(s, "SubjectAppearing", "subjectAppearing") ||
                            getValue(s, "SubjectName", "subjectName");

                        // =====================================================
                        // COLUMN 5 - UNIQUE CODE
                        // =====================================================

                        const uniqueCode =
                            getValue(s, "UniqueCode", "uniqueCode");

                        // =====================================================
                        // COLUMN 6 TO 10 - MARKS SCHEME
                        // =====================================================

                        const subjectCode =
                            getValue(s, "SubjectCodeType", "subjectCodeType");

                        const isPractical = subjectCode === "PR";

                        const theoryMax = isPractical ? "-" : "100";
                        const theoryMin = isPractical ? "-" : "50";

                        const practicalMax = isPractical ? "100" : "-";
                        const practicalMin = isPractical ? "50" : "-";

                        const schemeTotal = "100";

                        // =====================================================
                        // COLUMN 11 TO 13 - OBTAINED MARKS
                        // =====================================================

                        const theoryMarks =
                            getValue(s, "TheoryObtained", "theoryObtained");

                        const practicalMarks =
                            getValue(s, "PracticalObtained", "practicalObtained");

                        const totalMarks =
                            getValue(s, "ObtainedTotal", "obtainedTotal");

                        // =====================================================
                        // COLUMN 14 TO 16 - GRACE / REQUIRED / DISTINCTION
                        // =====================================================

                        const grace =
                            getValue(s, "GraceMarks", "graceMarks");

                        const required =
                            getValue(s, "Required_To_Appear", "required_To_Appear");

                        const distinction =
                            getValue(s, "Distinction", "distinction");

                        let rowStyle = "";

                        if (hasValue(required)) {
                            rowStyle = "background-color:#f8d7da;";
                        }
                        else if (hasValue(grace)) {
                            rowStyle = "background-color:#fff3cd;";
                        }

                        // =====================================================
                        // COLUMN 4 TO 16
                        // =====================================================

                        html += `
                            <td class="subject-row-inner" style="${rowStyle}">
                                ${displayValue(subjectAppearing)}
                            </td>

                            <td style="${rowStyle}">
                                ${displayValue(uniqueCode)}
                            </td>

                            <td style="${rowStyle}">
                                ${theoryMax}
                            </td>

                            <td style="${rowStyle}">
                                ${theoryMin}
                            </td>

                            <td style="${rowStyle}">
                                ${practicalMax}
                            </td>

                            <td style="${rowStyle}">
                                ${practicalMin}
                            </td>

                            <td style="${rowStyle}">
                                ${schemeTotal}
                            </td>

                            <td style="${rowStyle}">
                                ${fmtMark(theoryMarks)}
                            </td>

                            <td style="${rowStyle}">
                                ${fmtMark(practicalMarks)}
                            </td>

                            <td style="${rowStyle}">
                                ${fmtMark(totalMarks)}
                            </td>

                            <td style="${rowStyle}">
                                ${displayValue(grace)}
                            </td>

                            <td style="${rowStyle}">
                                ${displayValue(required)}
                            </td>

                            <td class="border-r" style="${rowStyle}">
                                ${displayValue(distinction)}
                            </td>
                        `;

                        // =====================================================
                        // COLUMN 17, 18 - GRAND TOTAL / RESULT
                        // =====================================================

                        if (isFirst) {

                            html += `
                                <td rowspan="${rowspan}" class="border-r">
                                    ${fmtMark(
                                getValue(first, "GrandTotal", "grandTotal")
                            )}
                                </td>

                                <td rowspan="${rowspan}">
                                    ${displayValue(
                                getValue(first, "Result", "result")
                            )}
                                </td>
                            `;
                        }

                        html += "</tr>";
                    });
                });

                $("#trResultBody").html(html);

                // =====================================================
                // HEADER DETAILS
                // =====================================================

                const firstRecord = response[0];

                const subjectHeading =
                    getValue(firstRecord, "SubjectNameCourseWise", "subjectNameCourseWise");

                const examHeading =
                    getValue(firstRecord, "ExamName", "examName");

                if (subjectHeading) {
                    $("#subject_Id").text(subjectHeading);
                }

                if (examHeading) {
                    $("#ExamnameId").text(examHeading);
                }

                console.log("Total API records:", response.length);
                console.log("Total students:", studentGroups.size);

                response.filter(function (x) {

                    return getValue(x, "SubjectCodeType", "subjectCodeType") === "PR";

                }).forEach(function (x) {

                    console.log(
                        "PR Practical Marks:",
                        getValue(x, "PracticalObtained", "practicalObtained")
                    );
                });
            },

            error: function (xhr) {

                console.error("TR API Error:", xhr.status, xhr.responseText);

                $("#trResultBody").html(
                    '<tr><td colspan="18">Unable to load TR data. Please check API.</td></tr>'
                );

                alert("TR data load nahi hua. API URL aur response check karo.");
            }
        });
    });

    // =====================================================
    // PRINT BUTTON
    // =====================================================

    $("#btnPrintTR").click(function () {
        printLedger();
    });

});


// ============================================================
// PRINT LEDGER - OLD TR CANDIDATE-WISE PAGINATION
// ============================================================

function printLedger() {

    console.log("printLedger v6 - candidate-wise grouping + measured pagination");

    var pageEl = document.querySelector(".page");

    if (!pageEl) {
        alert("Ledger table not found.");
        return;
    }

    var ledgerEl = pageEl.querySelector(".ledger");

    if (!ledgerEl) {
        alert("Ledger table not found.");
        return;
    }

    var allRows = Array.from(ledgerEl.querySelectorAll("tbody tr"));

    if (allRows.length === 0) {
        alert("No student records found.");
        return;
    }

    var groups = [];
    var currentGroup = null;

    allRows.forEach(function (tr) {

        if (currentGroup === null || tr.classList.contains("candidate-row")) {
            currentGroup = [];
            groups.push(currentGroup);
        }

        currentGroup.push(tr);
    });

    var styleHtml = "";

    document.querySelectorAll("style").forEach(function (el) {
        styleHtml += el.outerHTML;
    });

    var layoutCSS =
        "@page { size: A4 landscape; margin: 6mm; }" +
        "html, body { margin: 0 !important; padding: 0 !important; background: #fff !important; }" +
        ".no-print { display: none !important; }" +
        ".search-row { display: none !important; }" +
        ".page {" +
        "width: 285mm !important;" +
        "max-width: none !important;" +
        "margin: 0 !important;" +
        "padding: 0 !important;" +
        "box-shadow: none !important;" +
        "border: none !important;" +
        "page-break-inside: auto !important;" +
        "page-break-after: auto !important;" +
        "break-inside: auto !important;" +
        "break-after: auto !important;" +
        "}" +
        ".page table.ledger, table.ledger {" +
        "page-break-inside: auto !important;" +
        "break-inside: auto !important;" +
        "}" +
        ".ledger tbody tr {" +
        "page-break-inside: avoid !important;" +
        "break-inside: avoid !important;" +
        "}" +
        ".page-break {" +
        "page-break-before: always !important;" +
        "break-before: page !important;" +
        "height: 0;" +
        "}";

    function buildDoc(bodyHtml) {

        return "<!DOCTYPE html><html><head>" +
            '<meta charset="UTF-8">' +
            "<title>Tabulation Register</title>" +
            styleHtml +
            "<style>" + layoutCSS + "</style>" +
            "</head><body>" + bodyHtml + "</body></html>";
    }

    var PAGE_HEIGHT_PX = (210 - 12) * 96 / 25.4;
    var SAFETY_PX = 24;
    var FALLBACK_PER_PAGE = 2;

    removeFrame("printMeasureFrame");
    removeFrame("printIframe");

    var measureFrame = document.createElement("iframe");

    measureFrame.id = "printMeasureFrame";

    measureFrame.style.cssText =
        "position:fixed;left:-9999px;top:0;width:297mm;height:210mm;border:none;visibility:hidden;";

    document.body.appendChild(measureFrame);

    var measureClone = pageEl.cloneNode(true);
    var measureTbody = measureClone.querySelector("tbody");

    measureTbody.innerHTML = "";

    allRows.forEach(function (tr) {
        measureTbody.appendChild(tr.cloneNode(true));
    });

    measureFrame.onload = function () {

        var pages;

        try {
            pages = paginate(measureFrame.contentWindow.document);
        }
        catch (e) {
            console.warn("Measure failed:", e);
            pages = fixedPagination();
        }

        removeFrame("printMeasureFrame");
        printPages(pages);
    };

    var mDoc = measureFrame.contentWindow.document;

    mDoc.open();
    mDoc.write(buildDoc(measureClone.outerHTML));
    mDoc.close();

    function paginate(doc) {

        var mPage = doc.querySelector(".page");
        var mBody = doc.querySelector("tbody");

        var trs = Array.from(mBody.querySelectorAll("tr"));

        var overhead =
            mPage.getBoundingClientRect().height -
            mBody.getBoundingClientRect().height;

        var capacity = PAGE_HEIGHT_PX - overhead - SAFETY_PX;

        if (!isFinite(capacity) || capacity <= 0 || trs.length !== allRows.length) {
            return fixedPagination();
        }

        var idx = 0;

        var groupHeights = groups.map(function (g) {

            var h = 0;

            for (var k = 0; k < g.length; k++) {
                h += trs[idx++].getBoundingClientRect().height;
            }

            return h;
        });

        var result = [];
        var cur = [];
        var curH = 0;

        groups.forEach(function (g, gi) {

            var h = groupHeights[gi];

            if (cur.length > 0 && curH + h > capacity) {
                result.push(cur);
                cur = [];
                curH = 0;
            }

            cur.push(g);
            curH += h;
        });

        if (cur.length > 0) {
            result.push(cur);
        }

        return result;
    }

    function fixedPagination() {

        var result = [];

        for (var i = 0; i < groups.length; i += FALLBACK_PER_PAGE) {
            result.push(groups.slice(i, i + FALLBACK_PER_PAGE));
        }

        return result;
    }

    function printPages(pages) {

        var totalPages = pages.length || 1;
        var bodyHTML = "";

        for (var p = 0; p < pages.length; p++) {

            var pageClone = pageEl.cloneNode(true);

            var pageBox = pageClone.querySelector(".page-box");

            if (pageBox) {
                pageBox.textContent = "Page:" + (p + 1) + "/" + totalPages;
            }

            var footerPageNo = pageClone.querySelector(".page-number-footer");

            if (footerPageNo) {
                footerPageNo.textContent = "Page " + (p + 1);
            }

            var tbodyClone = pageClone.querySelector("tbody");

            if (tbodyClone) {

                tbodyClone.innerHTML = "";

                pages[p].forEach(function (group) {

                    group.forEach(function (tr) {
                        tbodyClone.appendChild(tr.cloneNode(true));
                    });
                });
            }

            if (p > 0) {
                bodyHTML += '<div class="page-break"></div>';
            }

            bodyHTML += pageClone.outerHTML;
        }

        var iframe = document.createElement("iframe");

        iframe.id = "printIframe";

        iframe.style.cssText =
            "position:fixed;left:-9999px;top:0;width:297mm;height:210mm;border:none;visibility:hidden;";

        document.body.appendChild(iframe);

        iframe.onload = function () {

            setTimeout(function () {

                iframe.contentWindow.focus();
                iframe.contentWindow.print();

                setTimeout(function () {
                    removeFrame("printIframe");
                }, 2500);

            }, 800);
        };

        var doc = iframe.contentWindow.document;

        doc.open();
        doc.write(buildDoc(bodyHTML));
        doc.close();
    }

    function removeFrame(id) {

        var frame = document.getElementById(id);

        if (frame) {
            frame.remove();
        }
    }
}