let currentQuestion = 0;
        const totalQuestions = 10;
        let answers = {};

        const slides = document.querySelectorAll('.question-slide');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const submitBtn = document.getElementById('submitBtn');
        const progressFill = document.getElementById('progressFill');
        const progressText = document.getElementById('progressText');
        const resultDiv = document.getElementById('result');
        const form = document.getElementById('quizForm');

        // Initialize quiz
        function init() {
            showQuestion(0);
            updateProgress();
            addEventListeners();
        }

        // Show specific question
        function showQuestion(n) {
            slides.forEach(slide => slide.classList.remove('active'));
            slides[n].classList.add('active');
            
            // Update navigation buttons
            prevBtn.style.display = n === 0 ? 'none' : 'inline-block';
            nextBtn.style.display = n === totalQuestions - 1 ? 'none' : 'inline-block';
            submitBtn.style.display = n === totalQuestions - 1 ? 'inline-block' : 'none';
            
            updateProgress();
        }

        // Update progress bar
        function updateProgress() {
            const progress = ((currentQuestion + 1) / totalQuestions) * 100;
            progressFill.style.width = progress + '%';
            progressText.textContent = `Question ${currentQuestion + 1} of ${totalQuestions}`;
        }

        // Navigate to next question
        function nextQuestion() {
            if (currentQuestion < totalQuestions - 1) {
                currentQuestion++;
                showQuestion(currentQuestion);
            }
        }

        // Navigate to previous question
        function prevQuestion() {
            if (currentQuestion > 0) {
                currentQuestion--;
                showQuestion(currentQuestion);
            }
        }

        // Add event listeners
        function addEventListeners() {
            prevBtn.addEventListener('click', prevQuestion);
            nextBtn.addEventListener('click', nextQuestion);
            
            // Handle option selection
            document.querySelectorAll('.option').forEach(option => {
                option.addEventListener('click', function() {
                    const input = this.querySelector('input[type="radio"]');
                    const questionName = input.name;
                    
                    // Remove selected class from all options in this question
                    const questionSlide = this.closest('.question-slide');
                    questionSlide.querySelectorAll('.option').forEach(opt => {
                        opt.classList.remove('selected');
                    });
                    
                    // Add selected class to clicked option
                    this.classList.add('selected');
                    input.checked = true;
                    
                    // Store answer
                    answers[questionName] = parseInt(input.value);
                });
            });

            // Handle form submission
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                calculateResults();
            });
        }

        // Calculate and display results
        function calculateResults() {
            const totalScore = Object.values(answers).reduce((sum, value) => sum + value, 0);
            
            // Hide quiz form and progress
            form.style.display = 'none';
            document.querySelector('.progress-container').style.display = 'none';
            
            let resultClass, resultIcon, resultTitle, resultDescription, recommendations;

            if (totalScore <= 120) {
                resultClass = 'excellent';
                resultIcon = '😎';
                resultTitle = 'Excellent Mental Wellness!';
                resultDescription = 'You\'re doing great! Your stress levels are well-managed and you have healthy coping mechanisms in place.';
                recommendations = `
                    <div class="helpline">
                        <h4>Keep up the great work:</h4>
                        <p>• Continue your current self-care practices</p>
                        <p>• Maintain your work-life balance</p>
                        <p>• Share your strategies with others</p>
                    </div>
                `;
            } else if (totalScore <= 200) {
                resultClass = 'good';
                resultIcon = '😐';
                resultTitle = 'Mild Stress Detected';
                resultDescription = 'You\'re experiencing some stress, but it\'s manageable. Consider incorporating more relaxation techniques into your routine.';
                recommendations = `
                    <div class="helpline">
                        <h4>Recommended actions:</h4>
                        <p>• Practice deep breathing exercises</p>
                        <p>• Try meditation or mindfulness</p>
                        <p>• Ensure adequate sleep and exercise</p>
                        <p>• Consider talking to a counselor</p>
                    </div>
                `;
            } else if (totalScore <= 300) {
                resultClass = 'moderate';
                resultIcon = '😟';
                resultTitle = 'Moderate Stress Levels';
                resultDescription = 'You\'re experiencing significant stress that may be impacting your daily life. It\'s important to take action now.';
                recommendations = `
                    <div class="helpline">
                        <h4>Important steps to take:</h4>
                        <p>• Speak with a mental health professional</p>
                        <p>• Practice regular stress management techniques</p>
                        <p>• Reach out to trusted friends or family</p>
                        <p>• Consider lifestyle changes</p>
                        <br>
                        <h4>📞 Mental Health Support:</h4>
                        <div class="helpline-number">1800-599-0019 (KIRAN Helpline India)</div>
                    </div>
                `;
            } else {
                resultClass = 'concerning';
                resultIcon = '🚨';
                resultTitle = 'High Stress - Immediate Support Needed';
                resultDescription = 'Your stress levels are very high and may require immediate professional attention. Please don\'t hesitate to reach out for help.';
                recommendations = `
                    <div class="helpline">
                        <h4>🚨 Urgent Action Required:</h4>
                        <p>• Contact a mental health professional immediately</p>
                        <p>• Reach out to emergency services if you\'re in crisis</p>
                        <p>• Don\'t face this alone - support is available</p>
                        <br>
                        <h4>📞 Emergency Mental Health Support:</h4>
                        <div class="helpline-number">9152987821 (KIRAN Mental Health Helpline)</div>
                        <div class="helpline-number">1800-599-0019 (24/7 Support)</div>
                    </div>
                `;
            }

            resultDiv.innerHTML = `
                <div class="result-icon">${resultIcon}</div>
                <h2 class="result-title">${resultTitle}</h2>
                <p class="result-description">${resultDescription}</p>
                <p><strong>Your Score: ${totalScore}/400</strong></p>
                ${recommendations}
                <br>
                <button class="btn btn-primary" onclick="location.reload()">Take Assessment Again</button>
            `;
            
            resultDiv.className = `result ${resultClass} show`;
        }

        // Initialize the quiz when page loads
        document.addEventListener('DOMContentLoaded', init);