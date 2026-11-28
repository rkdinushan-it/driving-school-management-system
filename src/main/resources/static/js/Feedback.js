/**
 * DriveXpert Academy - Feedback System (FINAL STABLE VERSION)
 * Backend Keys: studentName, message, rating, id
 */


var API_URL = "http://localhost:8080/api/feedback";

document.addEventListener('DOMContentLoaded', fetchReviews);

// 1. Database
async function fetchReviews() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();

        // Debugging:
        console.log("Database Data:", data);

        renderReviews(data);
    } catch (error) {
        console.error("Error fetching reviews:", error);
    }
}

// 2. New Feedback  Submit
async function submitFeedback() {
    const nameField = document.getElementById("userName");
    const ratingField = document.getElementById("userRating");
    const feedbackField = document.getElementById("userFeedback");

    const name = nameField.value.trim();
    const rating = ratingField.value;
    const feedbackText = feedbackField.value.trim();

    if (name === "" || feedbackText === "") {
        alert("Please enter both your name and experience.");
        return;
    }

    // Java Entity  (studentName, message) data Mapping
    const reviewData = {
        studentName: name,
        message: feedbackText,
        rating: parseInt(rating)
    };

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(reviewData)
        });

        if (response.ok) {
            alert("Review submitted successfully!");
            nameField.value = "";
            feedbackField.value = "";
            fetchReviews(); // List Refresh
        }
    } catch (error) {
        alert("Server error. Please check if Backend is running.");
    }
}

// 3. Displaying data on the screen
function renderReviews(reviews) {
    const reviewsList = document.getElementById("reviewsList");
    if (!reviewsList) return;

    reviewsList.innerHTML = "";

    // To show the latest data first
    const displayData = [...reviews].reverse();

    displayData.forEach((item) => {
        let stars = "⭐".repeat(item.rating || 5);

        const reviewItem = document.createElement("div");
        reviewItem.style.cssText = `
            background: rgba(255, 255, 255, 0.05);
            padding: 20px;
            border-radius: 15px;
            margin-bottom: 20px;
            border: 1px solid rgba(255, 255, 255, 0.1);
            position: relative;
            backdrop-filter: blur(5px);
        `;


        const displayName = item.studentName || "Valued Student";
        const displayMessage = item.message || "No comment provided";

        reviewItem.innerHTML = `
            <div style="padding-right: 40px;">
                <strong style="color: #4285f4; font-size: 16px;">${displayName}</strong>
                <div style="margin: 5px 0;">${stars}</div>
                <p style="color: #cbd5e1; margin: 0; font-style: italic; line-height: 1.5;">
                    "${displayMessage}"
                </p>
                <small style="color: #64748b; font-size: 11px; display: block; margin-top: 8px;">
                    Date: ${item.date || "Just now"}
                </small>
            </div>
            <button onclick="deleteReview(${item.id})" style="
                position: absolute;
                top: 20px;
                right: 20px;
                background: none;
                border: none;
                color: #ff4d4d;
                cursor: pointer;
                font-size: 20px;">🗑️</button>
        `;
        reviewsList.appendChild(reviewItem);
    });
}

// 4. Delete
async function deleteReview(id) {
    if (!id) return;
    if (confirm("Do you want to delete this review?")) {
        try {
            await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
            fetchReviews();
        } catch (error) {
            console.error("Delete error:", error);
        }
    }
}