
import { GoogleGenAI, Type } from "@google/genai";
import { Question, Topic } from "../types";

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        questions: {
            type: Type.ARRAY,
            description: "A list of 5 trivia questions.",
            items: {
                type: Type.OBJECT,
                properties: {
                    question: {
                        type: Type.STRING,
                        description: "The trivia question.",
                    },
                    options: {
                        type: Type.ARRAY,
                        description: "An array of 4 possible answers.",
                        items: {
                            type: Type.STRING,
                        }
                    },
                    correctAnswer: {
                        type: Type.STRING,
                        description: "The correct answer, which must be one of the provided options.",
                    },
                    realKnowledge: {
                        type: Type.STRING,
                        description: "A short, interesting fact or piece of trivia related to the correct answer.",
                    },
                },
                required: ["question", "options", "correctAnswer", "realKnowledge"],
            }
        }
    },
    required: ["questions"],
};

export const fetchTriviaQuestions = async (topic: Topic): Promise<Question[]> => {
    try {
        const prompt = `Generate 5 unique and challenging multiple-choice trivia questions about ${topic}. Each question must have exactly 4 options. Ensure the 'correctAnswer' value is always one of the strings in the 'options' array. For each question, also provide a 'realKnowledge' field containing a short, interesting fact or explanation related to the correct answer.`;
        
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                temperature: 1, // Higher temperature for more varied questions
            },
        });

        const jsonText = response.text.trim();
        const parsedData = JSON.parse(jsonText);
        
        // Validate the structure
        if (!parsedData.questions || !Array.isArray(parsedData.questions)) {
            throw new Error("Invalid data structure received from API.");
        }

        // Additional validation to ensure options have 4 items and correctAnswer is valid
        const validatedQuestions = parsedData.questions.filter((q: Question) => 
            q.options && q.options.length === 4 && q.options.includes(q.correctAnswer) && q.realKnowledge
        );

        if (validatedQuestions.length !== parsedData.questions.length) {
            console.warn("Some questions were filtered out due to invalid data.");
        }

        if(validatedQuestions.length === 0) {
            throw new Error("No valid questions received from API.");
        }

        return validatedQuestions;

    } catch (error) {
        console.error("Error fetching trivia questions:", error);
        // Fallback to a default question in case of API failure
        return [
            {
                question: "The API call failed. What is the capital of France?",
                options: ["Berlin", "Madrid", "Paris", "Rome"],
                correctAnswer: "Paris",
                realKnowledge: "Paris is also known as the 'City of Light' (La Ville Lumière), a name it earned during the Enlightenment and later because it was one of the first European cities to adopt gas street lighting.",
            },
        ];
    }
};
