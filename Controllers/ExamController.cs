using Microsoft.AspNetCore.Mvc;

namespace NIAUNIVERSITYPANEL.Controllers
{
    public class ExamController : Controller
    {
        //public override void OnActionExecuting(ActionExecutingContext context)
        //{
        //    int? role = HttpContext.Session.GetInt32("Role");
        //    if (role == null)
        //    {
        //        context.Result = new RedirectToActionResult(
        //            "Login",
        //            "Account",
        //            null);

        //        return;
        //    }
        //    if (role != 1)
        //    {
        //        context.Result = new RedirectToActionResult(
        //            "Logout",
        //            "Account",
        //            null);

        //        return;
        //    }

        //    base.OnActionExecuting(context);
        //}

        public IActionResult rolllist()
        {
            return View();
        }
        public IActionResult admitcard()
        {
            return View();
        }
        public IActionResult bulkadmitcard()
        {
            return View();
        }
        public IActionResult resultsheet()
        {
            return View();
        }
        public IActionResult resulttr()
        {
            return View();
        }
        public IActionResult resultReports()
        {
            return View();
        }
        public IActionResult revaltr()
        {
            return View();
        }
        public IActionResult re_revaltr()
        {
            return View();
        }
        public IActionResult result()
        {
            return View();
        }
        public IActionResult examinerlist()
        {
            return View();
        }

        public IActionResult ExaminerCreate()
        {
            return View();
        }

        public IActionResult AssignedPaperExaminer()
        {
            return View();
        }
        public IActionResult ansbooklist()
        {
            return View();
        }
        public IActionResult revallist()
        {
            return View();
        }
        public IActionResult billprint()
        {
            return View();
        }
        public IActionResult AttSheet()
        {
            return View();
        }
        public IActionResult AttendanceSeet()
        {
            return View();
        }
        public IActionResult AttendanceSeetPnk()
        {
            return View();
        }

        public IActionResult StudentAttendance()
        {
            return View();
        }
        public IActionResult StudentAttendancePnk()
        {
            return View();
        }
        public IActionResult RollnumberSeet()
        {
            return View();
        }
        public IActionResult RollnumberSeetPnk()
        {
            return View();
        }
        public IActionResult P_Report()
        {
            return View();
        }
        public IActionResult IAReport()
        {
            return View();
        }
        public IActionResult ElectiveMarksReport()
        {
            return View();
        }
        public IActionResult ExcelDataResultForDG()
        {
            return View();
        }
        public IActionResult ElectiveMark()
        {
            return View();
        }

        public IActionResult resulttrug()
        {
            return View();
        }

        public IActionResult resulttrugPNK()
        {
            return View();
        }
        public IActionResult resulttrugIV()
        {
            return View();
        }
        public IActionResult resulttrugIII()
        {
            return View();
        }

        public IActionResult resultpkt()
        {
            return View();
        }

        public IActionResult dataforresult()
        {
            return View();
        }
        public IActionResult dataforresultIIIBAMS()
        {
            return View();
        }
        public IActionResult dataforresultBAMSIV()
        {
            return View();
        }
        
        public IActionResult dataforresultpkt()
        {
            return View();
        }

        public IActionResult Studentmarksheet(string enrollmentNumber)
        {
            ViewBag.enrollment=enrollmentNumber;
            return View();
        }

        public IActionResult Studentmarksheetpkt(string enrollmentNumber)
        {
            ViewBag.enrollment=enrollmentNumber;
            return View();
        }

        public IActionResult StudentmarksheetIIIBAMS(string enrollmentNumber)
        {
            ViewBag.enrollment=enrollmentNumber;
            return View();
        }
        
        public IActionResult StudentmarksheetBAMSIV(string enrollmentNumber)
        {
            ViewBag.enrollment=enrollmentNumber;
            return View();
        }
        public IActionResult StudentResultSheet()
        {           
            return View();
        }

        public IActionResult OldExamDetailsmdms()
        {
            return View();
        }
        public IActionResult resultMDMSII()
        {
            return View();
        }

        public IActionResult StudentReportForMarsheetMDMSII()
        {
            return View();
        }

        public IActionResult StudentmarksheettMDMSII(
       string enrollmentNumber,
       string examName)
        {
            ViewBag.enrollment = enrollmentNumber;

            ViewBag.examName = examName;

            // Existing view compatibility
            ViewBag.examId = examName;

            return View();
        }

        public IActionResult MDMSPartII()
        {
            return View();
        }

        public IActionResult StudentResultMDMSPartII()
        {
            return View();
        }


    }
}
