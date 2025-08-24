import axios from 'axios';

export const callLLM = async (model: string, prompt: string) => {
  try {
    const response = await axios.post(`http://localhost:8080/api/v1/chat/${model}`, {
      prompt
    }, {
      headers: {
        'Content-Type': 'application/json',
      },
    });

    return response.data.content;
  } catch (error) {
    console.error(`Error calling ${model} API:`, error);
    if (axios.isAxiosError(error)) {
      return `Error: ${error.response?.data?.message || error.message}`;
    }
    return `Error: ${error instanceof Error ? error.message : String(error)}`;
  }
};
