async function generatePlan() {

    const output = document.getElementById("planOutput");

    const examDate = document.getElementById("examDate").value;
    const subjects = document.getElementById("subjects").value;
    const weak = document.getElementById("weakSubjects").value;
    const hours = document.getElementById("hoursPerDay").value;
    const level = document.getElementById("level").value;

    if (!examDate || !subjects || !hours || !level) {
        output.innerHTML = "⚠️ Please fill all fields";
        return;
    }

    // 🔥 Premium Loading UI
    output.innerHTML = `
        <div class="ai-box">
            <div class="ai-header">
                🤖 AI Planner
            </div>
            <div class="loading-dots">Thinking...</div>
        </div>
    `;

    const prompt = `
You are a smart study planner.

Create a personalized plan:

Exam Date: ${examDate}
Subjects: ${subjects}
Weak Subjects: ${weak}
Daily Study Hours: ${hours}
Level: ${level}

Rules:
- Day-wise plan
- Time distribution
- Focus on weak subjects
- Add revision
- Add 1 rest day/week
- Keep realistic
`;

    try {
        const response = await fetch(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=AIzaSyBGbGmvLURHewICBi_DmVYp0NdEG0I0OiA",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    contents: [
                        {
                            role: "user",
                            parts: [{ text: prompt }]
                        }
                    ]
                })
            }
        );

        const data = await response.json();
        console.log(data);

        // ✅ SAFE EXTRACTION
        let text = "⚠️ No response from AI";

        if (data?.candidates?.length > 0) {
            text = data.candidates[0]?.content?.parts?.[0]?.text || text;
        } else if (data?.error) {
            text = "❌ " + data.error.message;
        }

        showAIResponse(text);

    } catch (err) {
        console.error(err);
        output.innerHTML = "❌ Connection error";
    }
}

// 🔥 Format AI output nicely
function formatPlan(text) {

    let days = text.split(/Day \d+:/).slice(1);

    let html = "";

    days.forEach((d, i) => {
        html += `
        <div class="day-box">
            <div class="day-title">📅 Day ${i + 1}</div>
            <div class="day-content">${d.replace(/\n/g, "<br>")}</div>
        </div>
        `;
    });

    return html;
}

output.innerHTML += `
<div class="motivation">
🔥 Stay consistent — small steps daily = big results!
</div>
`;



function showAIResponse(text) {
    const output = document.getElementById("planOutput");

    output.innerHTML = `
        <div class="ai-box">
            <div class="ai-header">
                <span class="robot">🤖</span>
                <span>AI Study Planner</span>
            </div>

            <div class="ai-message" id="aiMessage"></div>
        </div>
    `;

    typeEffect(formatPlan(text), "aiMessage");
}



function typeEffect(text, elementId) {
    let i = 0;
    let speed = 15;

    function typing() {
        if (i < text.length) {
            document.getElementById(elementId).innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        }
    }

    typing();
}