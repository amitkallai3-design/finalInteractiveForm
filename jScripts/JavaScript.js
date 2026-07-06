// מערכים גלובליים של תמונות הרדיו
const pathImages = ["studyImg", "travelImg", "abroadImg"];
const pathTexts = ["לימודים", "טיול בעולם", "עבודה בחו״ל"];

// מערכים גלובליים של הצ׳קבוקסים ותמונות ההעדפות
const checkBoxes = ["money", "experience", "culture"];
const preferenceImages = ["moneyImg", "experienceImg", "cultureImg"];
const checkText = ["להרוויח כסף", "לצבור ניסיון", "להכיר תרבויות"];

// מציגה רק את התמונה שמתאימה לכפתור הרדיו שנבחר
function showPathImage()
{
    const pathButtons = document.getElementsByName("path");

    for(let i = 0; i < pathImages.length; i++)
    {
        document.getElementById(pathImages[i]).style.display = "none";
    }

    for(let i = 0; i < pathButtons.length; i++)
    {
        if(pathButtons[i].checked === true)
        {
            document.getElementById(pathImages[i]).style.display = "block";
        }
    }

    checkFormGame();
}

// מדגישה את תמונות הצ׳קבוקס שסומנו ומשאירה את השאר בחצי שקיפות
function markPreferenceImages()
{
    for(let i = 0; i < checkBoxes.length; i++)
    {
        if(document.getElementById(checkBoxes[i]).checked === true)
        {
            document.getElementById(preferenceImages[i]).classList.add("activePreference");
        }
        else
        {
            document.getElementById(preferenceImages[i]).classList.remove("activePreference");
        }
    }
}

// בודקת האם מולאה תיבת הטקסט והאם נבחר כפתור רדיו, ורק אז מפעילה את כפתור האישור
function checkFormGame()
{
    let userName = document.getElementById("userName").value;
    const pathButtons = document.getElementsByName("path");
    let isPathSelected = false;

    for(let i = 0; i < pathButtons.length; i++)
    {
        if(pathButtons[i].checked === true)
        {
            isPathSelected = true;
        }
    }

    if(userName !== "" && isPathSelected === true)
    {
        document.getElementById("okButton").disabled = false;
        document.getElementById("okButton").classList.add("enabledButton");
    }
    else
    {
        document.getElementById("okButton").disabled = true;
        document.getElementById("okButton").classList.remove("enabledButton");
    }
}

// מציגה הודעת סיכום עם השם, בחירת הרדיו וכל הצ׳קבוקסים שסומנו
function showResult()
{
    let userName = document.getElementById("userName").value;
    const pathButtons = document.getElementsByName("path");

    let selectedPath = "";
    let selectedPreferences = "";

    for(let i = 0; i < pathButtons.length; i++)
    {
        if(pathButtons[i].checked === true)
        {
            selectedPath = pathTexts[i];
        }
    }

    for(let i = 0; i < checkBoxes.length; i++)
    {
        if(document.getElementById(checkBoxes[i]).checked === true)
        {
            selectedPreferences = selectedPreferences + "✔ " + checkText[i] + "<br>";
        }
    }

    if(selectedPreferences === "")
    {
        selectedPreferences = "לא סומנו העדפות נוספות";
    }

    document.getElementById("resultBox").style.display = "block";
    document.getElementById("resultBox").innerHTML =
        " מעולה " + userName + "!" +
        "<br><br>בחרתם במסלול: <strong>" + selectedPath + "</strong>" +
        "<br><br>חשוב לכם בדרך:" +
        "<br>" + selectedPreferences +
        "<br>בהצלחה בצעד הבא שלכם!";
}
