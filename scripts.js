function fuse() {
    // Check if the player is eligible to fuse (S-Class and 5SX total power)
    if (rank === "S-Class" && totalPower >= 5e21) {
        // Reset all stats except for tokens and multipliers
        strength = 0;
        endurance = 0;
        psychic = 0;
        totalPower = 0;
        rank = "F-Class";  // Reset to F-Class
        rankMultiplier = 1;

        // Set the fuse multiplier to 25x
        fuseMultiplier = 25;

        // Update the player's rank and total power display
        updateRankUI();

        // Show the fuse multiplier below the rank multiplier
        document.getElementById("fuse-multiplier").innerText = `${fuseMultiplier}x`;

        // Show a success notification to the player
        showNotification("You fused and are now starting fresh with a 25x multiplier!");

        // Hide any previous error message (in case it was visible)
        document.getElementById("fuse-error-message").style.display = "none";
    } else {
        // Show an error notification and display the error message above the screen
        showNotification("You need to be S-Class and have at least 5SX total power to fuse.");
        document.getElementById("fuse-error-message").style.display = "block"; // Show the error message above the screen

        // Hide the error message after 3 seconds
        setTimeout(() => {
            document.getElementById("fuse-error-message").style.display = "none";
        }, 3000);
    }
}

function showNotification(message) {
    const notification = document.getElementById("notification");
    notification.innerText = message;
    notification.style.display = "block";
    setTimeout(() => {
        notification.style.display = "none";
    }, 3000);
}

function updateRankUI() {
    const rankText = document.getElementById("rank");
    const rankMultiplierText = document.getElementById("rank-multiplier");
    const fuseMultiplierText = document.getElementById("fuse-multiplier");

    rankText.innerText = `Current Rank: ${rank}`;
    rankMultiplierText.innerText = `${rankMultiplier}x`;

    // Show the fuse multiplier after fusion
    if (fuseMultiplier) {
        fuseMultiplierText.innerText = `${fuseMultiplier}x`;
    }

    // Enable or disable the fuse button based on S-Class and 5SX total power
    const fuseButton = document.getElementById("fuseButton");
    if (rank === "S-Class" && totalPower >= 5e21) {
        fuseButton.disabled = false;
    } else {
        fuseButton.disabled = true;
    }
}

// Call updateRankUI whenever rank or totalPower changes
updateRankUI(); 
