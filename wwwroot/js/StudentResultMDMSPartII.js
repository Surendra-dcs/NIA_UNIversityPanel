
$(document).ready(function () {

    console.log("Student Result MD/MS Part-II Loaded");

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

    console.log("Student Result API URL:", API_URL);

    // =====================================================
    // CONSTANT DATA - SAME AS TR
    // =====================================================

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
    // DROPDOWN INITIALIZATION
    // =====================================================

    $("#ExamId").html('<option value="">Select Exam</option>');
    $("#courseId").html('<option value="">Select Course</option>');
    $("#part").html('<option value="">Select Part</option>');
    $("#BatchId").html('<option value="">Select Batch</option>');

    $("#ExamId").append(
        $("<option>", {
            value: examName,
            text: examName
        })
    );

    $("#ExamId").on("change", function () {

        const selectedExam = $(this).val();

        $("#courseId").html('<option value="">Select Course</option>');
        $("#part").html('<option value="">Select Part</option>');
        $("#BatchId").html('<option value="">Select Batch</option>');

        resetStudentTableMDMSPartII();

        if (selectedExam) {
            $.each(courses, function (index, course) {
                $("#courseId").append(
                    $("<option>", {
                        value: course,
                        text: course
                    })
                );
            });
        }
    });

    $("#courseId").on("change", function () {

        const selectedCourse = $(this).val();

        $("#part").html('<option value="">Select Part</option>');
        $("#BatchId").html('<option value="">Select Batch</option>');

        resetStudentTableMDMSPartII();

        if (selectedCourse) {
            $("#part").append(
                $("<option>", {
                    value: "Part-II",
                    text: "Part-II"
                })
            );
        }
    });

    $("#part").on("change", function () {

        const selectedPart = $(this).val();

        $("#BatchId").html('<option value="">Select Batch</option>');

        resetStudentTableMDMSPartII();

        if (selectedPart) {
            $("#BatchId").append(
                $("<option>", {
                    value: "2023",
                    text: "2023"
                })
            );
        }
    });

    // =====================================================
    // RESET STUDENT TABLE
    // =====================================================

    window.resetStudentTableMDMSPartII = function () {

        $("#examTable tbody").html(`
            <tr>
                <td colspan="6" class="text-center">
                    Please select Exam, Course, Part and Batch.
                </td>
            </tr>
        `);
    };

    // =====================================================
    // SEARCH STUDENT REPORT
    // =====================================================

    window.loadStudentReportMDMSPartII = function () {

        const selectedExam = $("#ExamId").val();
        const selectedCourse = $("#courseId").val();
        const selectedPart = $("#part").val();
        const selectedBatch = $("#BatchId").val();

        if (!selectedExam || !selectedCourse ||
            !selectedPart || !selectedBatch) {

            alert("Please select Exam Name, Course, Part and Batch.");
            return;
        }

        $("#examTable tbody").html(`
            <tr>
                <td colspan="6" class="text-center">
                    Loading student records...
                </td>
            </tr>
        `);

        console.log("Student Result Search:", {
            examName: selectedExam,
            courseName: selectedCourse,
            part: selectedPart,
            batch: selectedBatch
        });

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

                console.log("Student Result API Response:", response);

                let records = response;

                if (response && !Array.isArray(response)) {
                    records = response.data || response.result || response;
                }

                if (!Array.isArray(records) || records.length === 0) {

                    $("#examTable tbody").html(`
                        <tr>
                            <td colspan="6" class="text-center">
                                No student records found.
                            </td>
                        </tr>
                    `);

                    return;
                }

                // =====================================================
                // ONE ROW PER STUDENT
                // =====================================================

                const students = [];
                const seenStudents = new Set();

                records.forEach(function (item) {

                    const enrollment =
                        item.EnrollmentNumber || item.enrollmentNumber || "";

                    const roll =
                        item.RollNumber || item.rollNumber || "";

                    const candidate =
                        item.CandidateName || item.candidateName || "";

                    const father =
                        item.FatherName || item.fatherName || "";

                    const dob =
                        item.DateOfBirth || item.dateOfBirth ||
                        item.DOB || item.Dob || "";

                    const key = String(enrollment || roll).trim();

                    if (!key || seenStudents.has(key)) {
                        return;
                    }

                    seenStudents.add(key);

                    students.push({
                        enrollment: enrollment,
                        roll: roll,
                        candidate: candidate,
                        father: father,
                        dob: dob
                    });
                });

                if (students.length === 0) {

                    $("#examTable tbody").html(`
                        <tr>
                            <td colspan="6" class="text-center">
                                No student records found.
                            </td>
                        </tr>
                    `);

                    return;
                }

                let html = "";

                students.forEach(function (student, index) {

                    html += `
                        <tr>
                            <td>${escapeStudentResultText(index + 1)}</td>

                            <td>
                                <a href="javascript:void(0)"
                                   class="enrollment-link"
                                   data-enrollment="${escapeStudentResultText(student.enrollment)}"
                                   data-examname="${escapeStudentResultText(selectedExam)}">
                                    ${escapeStudentResultText(student.enrollment)}
                                </a>
                            </td>

                            <td>${escapeStudentResultText(student.roll)}</td>
                            <td>${escapeStudentResultText(student.candidate)}</td>
                            <td>${escapeStudentResultText(student.father)}</td>
                            <td>${escapeStudentResultText(student.dob)}</td>
                        </tr>
                    `;
                });

                $("#examTable tbody").html(html);

                console.log("Total Students:", students.length);
            },

            error: function (xhr, status, error) {

                console.error("Student Result API Error:", xhr.status, xhr.responseText);
                console.error("Status:", status);
                console.error("Error:", error);

                $("#examTable tbody").html(`
                    <tr>
                        <td colspan="6" class="text-center text-danger">
                            Unable to load student records. Please check API response.
                        </td>
                    </tr>
                `);
            }
        });
    };

    // =====================================================
    // ENROLLMENT NUMBER CLICK - OPEN MARKSHEET
    // =====================================================

    $(document).on("click", ".enrollment-link", function () {

        const enrollmentNumber = $(this).attr("data-enrollment");
        const selectedExamName = $(this).attr("data-examname");

        if (!enrollmentNumber || !selectedExamName) {
            alert("Enrollment Number or Exam Name missing.");
            return;
        }

        const url =
            "/Exam/StudentmarksheettMDMSII?enrollmentNumber=" +
            encodeURIComponent(enrollmentNumber) +
            "&examName=" +
            encodeURIComponent(selectedExamName);

        console.log("Opening MD/MS Part-II Marksheet:", url);

        window.open(url, "_blank");
    });

    // =====================================================
    // SAFE TEXT OUTPUT
    // =====================================================

    window.escapeStudentResultText = function (value) {

        return $("<div>")
            .text(value == null ? "" : String(value))
            .html();
    };

    // =====================================================
    // PRINT REPORT
    // =====================================================

    window.printStudentReportMDMSPartII = function () {

        const rows = $("#examTable tbody tr");

        if (rows.length === 0 ||
            rows.first().find("td").length === 1) {

            alert("Please search student report before printing.");
            return;
        }

        window.print();
    };

    console.log("Student Result Search, Enrollment Click and Print Registered");

});
