// Modal functions
function openModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modals = document.getElementsByClassName('modal');
    for (let i = 0; i < modals.length; i++) {
        if (event.target == modals[i]) {
            modals[i].style.display = 'none';
        }
    }
}

// AI Q&A System
const knowledgeBase = [
    {
        topic: "Introduction to Marketing",
        content: "Marketing is a process by which companies create value for customers and build strong customer relationships to capture value from customers in return. It involves understanding customer needs, wants, and demands."
    },
    {
        topic: "Marketing Mix and Process",
        content: "The marketing mix includes product, service, information, experience, and person. The marketing process involves understanding the marketplace and customer needs. Key elements include needs (states of deprivation), wants (shaped by culture), and demands (wants backed by buying power)."
    },
    {
        topic: "Understanding the Marketplace and Customer Needs",
        content: "Customer needs include physical, social, and individual aspects. Marketing myopia focuses only on existing wants, losing sight of underlying needs. Effective marketing requires a deep understanding of customer demands and market dynamics."
    },
    {
        topic: "Designing a Customer-Driven Marketing Strategy",
        content: "Marketing management involves choosing target markets and building profitable relationships. This includes market segmentation, target marketing, and value propositions. Strategies focus on delivering benefits that satisfy customer needs better than competitors."
    },
    {
        topic: "Marketing Management Orientations",
        content: "Key orientations include production concept (availability and affordability), product concept (quality and features), selling concept (promotion efforts), marketing concept (customer satisfaction), and societal concept (long-term interests). Each orientation guides how companies approach marketing decisions."
    },
    {
        topic: "Companywide Strategic Planning",
        content: "Strategic planning develops a fit between organizational goals and market opportunities. It includes defining a market-oriented mission, setting objectives, and designing the business portfolio. Tools like the BCG matrix and product/market expansion grid help analyze and grow businesses."
    },
    {
        topic: "Analyzing the Marketing Environment",
        content: "The marketing environment includes microenvironment (company, suppliers, intermediaries) and macroenvironment (demographic, economic, natural, technological, political, social, cultural). Companies must respond to these forces to build successful customer relationships."
    },
    {
        topic: "Consumer Markets and Consumer Buyer Behavior",
        content: "Consumer behavior involves factors like culture, subculture, social class, groups, personal factors, and psychological factors (motivation, perception, learning). The buyer decision process includes need recognition, information search, evaluation, purchase, and post-purchase behavior."
    },
    {
        topic: "Market Segmentation and Targeting",
        content: "Market segmentation divides markets into segments based on geographic, demographic, psychographic, and behavioral factors. Targeting strategies include undifferentiated, differentiated, concentrated, and micromarketing, ensuring segments are measurable, accessible, substantial, differentiable, and actionable."
    },
    {
        topic: "Differentiation and Positioning",
        content: "Positioning defines a product's place in consumers' minds. Differentiation can be through product, service, channel, people, or image. Strategies include more-for-more, more-for-the-same, same-for-less, less-for-much-less, and more-for-less positioning."
    }
];

function askAI() {
    const question = document.getElementById('question-input').value.toLowerCase();
    if (!question) return;

    const keywords = question.split(' ');
    let bestMatch = null;
    let maxMatches = 0;

    knowledgeBase.forEach(item => {
        const content = item.content.toLowerCase();
        let matches = 0;
        keywords.forEach(keyword => {
            if (content.includes(keyword)) {
                matches++;
            }
        });
        if (matches > maxMatches) {
            maxMatches = matches;
            bestMatch = item;
        }
    });

    const messagesDiv = document.getElementById('messages');
    messagesDiv.innerHTML += `<p><strong>You:</strong> ${question}</p>`;
    if (bestMatch) {
        messagesDiv.innerHTML += `<p><strong>AI:</strong> ${bestMatch.content}</p>`;
    } else {
        messagesDiv.innerHTML += `<p><strong>AI:</strong> I'm sorry, I couldn't find relevant information for your question.</p>`;
    }
    document.getElementById('question-input').value = '';
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}
