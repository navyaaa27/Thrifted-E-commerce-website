/* api.js */

const ANTHROPIC_API_KEY_STORAGE = 'stylesnap_anthropic_key';

const getApiKey = () => {
    return localStorage.getItem(ANTHROPIC_API_KEY_STORAGE) || '';
};

const setApiKey = (key) => {
    localStorage.setItem(ANTHROPIC_API_KEY_STORAGE, key);
};

const CALL_CLAUDE = async (system, prompt, mockResponse = "This is a demo response from Claude! ✨") => {
    try {
        const key = getApiKey();
        if (!key) {
            console.warn("No Anthropic API Key found. Using Demo Mode response.");
            // Simulate a brief delay for realism
            await new Promise(resolve => setTimeout(resolve, 800));
            return mockResponse;
        }
        
        const response = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': key,
                'anthropic-version': '2023-06-01',
                'anthropic-dangerous-direct-browser-access': 'true'
            },
            body: JSON.stringify({
                model: "claude-3-haiku-20240307",
                max_tokens: 400,
                system: system,
                messages: [
                    { role: "user", content: prompt }
                ]
            })
        });

        if (!response.ok) {
            const errBody = await response.text();
            console.error(`API Error ${response.status}: ${errBody}`);
            return `[Demo Mode Fallback] Error linking to Claude. Please check your API key in Admin.`;
        }

        const data = await response.json();
        return data.content[0].text;
    } catch(e) {
        console.error("Claude API call failed", e);
        return mockResponse;
    }
}

// 1. Smart Size Recommender
const recommendSize = async (height, weight, bodyType, fitPref) => {
    const prompt = `Measurements: Height ${height}, Weight ${weight}, Body Type: ${bodyType}, Prefers: ${fitPref}. Based on this, recommend a size (XS/S/M/L/XL) for vintage clothing. Explain why in 2-3 fun, friendly sentences.`;
    const sys = "You are a fun, sassy Y2K fashion expert recommending sizes. Use emojis.";
    const mock = `Based on your measurements (${height}, ${weight}), I'd say you're a perfect **Medium**! 🎀 Vintage sizing runs small, so going for an M will give you that effortlessly chic fit you're looking for. Stay iconic! ✨`;
    return await CALL_CLAUDE(sys, prompt, mock);
};

// 2. Outfit Idea Generator
const suggestOutfits = async (productName, category) => {
    const prompt = `I have this item: ${productName} (Vibe: ${category}). Give me 3 complete outfit ideas using this product.`;
    const sys = "You are a retro stylist. Give 3 fun but brief outfit ideas formatted as a list with aesthetic emojis.";
    const mock = `Here are 3 ways to style your ${productName}:
1. 💿 **Ultimate Y2K**: Pair it with low-rise flare jeans, a baby tee, and chunky platforms.
2. 🎀 **Coquette Dream**: Add a pleated mini skirt, lace socks, and a silk ribbon in your hair.
3. 🖤 **Grunge Edge**: Layer it over a distressed long-sleeve tee with combat boots and a silver choker.`;
    return await CALL_CLAUDE(sys, prompt, mock);
};

// 3. Style Quiz
const styleQuizResult = async (answersObj) => {
    const prompt = `Here are the user's quiz answers: ${JSON.stringify(answersObj)}.`;
    const sys = `Analyze the answers and return exactly this format:
Vibe Name: [e.g. Coquette Cowgirl 🎀🤠]
Description: [2-3 sentences of fun personality description]
Recommended Vibe Filter: [Coquette / Y2K / Grunge / Cottagecore]`;
    const mock = `Vibe Name: Retro Rebel 💿🖤
Description: You're a mix of edgy grunge and futuristic Y2K! You love making a statement with bold textures and vintage silhouettes.
Recommended Vibe Filter: Y2K`;
    return await CALL_CLAUDE(sys, prompt, mock);
};

// 4. Smart Search
const smartSearch = async (query) => {
    const prompt = `User typed: "${query}".`;
    const sys = `Extract the core fashion intent. Suggest 2-3 search terms and a clothing category (e.g. "Try: floral dresses, cardigans (Category: Cottagecore)"). No fluff.`;
    const mock = `I found some matches! Try: "velvet mini skirt", "lace tops" (Category: Coquette)`;
    return await CALL_CLAUDE(sys, prompt, mock);
};

window.claudeApi = {
    getApiKey, setApiKey, recommendSize, suggestOutfits, styleQuizResult, smartSearch
};
