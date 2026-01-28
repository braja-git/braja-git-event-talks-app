const fs = require('fs').promises;
const path = require('path');

const srcDir = path.join(__dirname, 'src');
const distDir = path.join(__dirname, 'dist');

const talksPath = path.join(srcDir, 'talks.json');
const templatePath = path.join(srcDir, 'template.html');
const cssPath = path.join(srcDir, 'style.css');
const jsPath = path.join(srcDir, 'script.js');
const outputPath = path.join(distDir, 'index.html');

async function build() {
    try {
        await fs.mkdir(distDir, { recursive: true });

        const talksData = await fs.readFile(talksPath, 'utf8');
        const talks = JSON.parse(talksData);

        let scheduleHtml = '';
        let currentTime = new Date();
        currentTime.setHours(10, 0, 0, 0); 

        const formatTime = (date) => date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });

        talks.forEach((talk, index) => {
            const startTime = new Date(currentTime);
            const endTime = new Date(startTime.getTime() + talk.duration * 60000);

            scheduleHtml += `
                <div class="schedule-item" data-categories="${talk.category.join(',')}">
                    <div class="time">${formatTime(startTime)} - ${formatTime(endTime)}</div>
                    <div class="details">
                        <h3>${talk.title}</h3>
                        <div class="speakers">By: ${talk.speakers.join(', ')}</div>
                        <div class="category">
                            ${talk.category.map(cat => `<span>${cat}</span>`).join('')}
                        </div>
                        <p>${talk.description}</p>
                    </div>
                </div>
            `;
            
            currentTime = new Date(endTime.getTime() + 10 * 60000);

            if (index === 2) {
                const lunchStartTime = new Date(currentTime);
                const lunchEndTime = new Date(lunchStartTime.getTime() + 60 * 60000);
                scheduleHtml += `
                    <div class="schedule-item break">
                        <div class="time">${formatTime(lunchStartTime)} - ${formatTime(lunchEndTime)}</div>
                        <div class="details">Lunch Break</div>
                    </div>
                `;
                currentTime = lunchEndTime;
            }
        });

        const template = await fs.readFile(templatePath, 'utf8');
        const css = await fs.readFile(cssPath, 'utf8');
        const js = await fs.readFile(jsPath, 'utf8');

        const finalHtml = template
            .replace('<!-- CSS_PLACEHOLDER -->', css)
            .replace('<!-- SCHEDULE_PLACEHOLDER -->', scheduleHtml)
            .replace('<!-- JS_PLACEHOLDER -->', js);

        await fs.writeFile(outputPath, finalHtml);

        console.log('Website built successfully! Find it in dist/index.html');

    } catch (error) {
        console.error('Error building website:', error);
    }
}

build();