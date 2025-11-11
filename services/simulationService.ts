// This service provides offline simulation for specific OmniCore AI tools.

const simulateDelay = (ms: number) => new Promise(res => setTimeout(res, ms));

const getSystemInstruction = (toolName: string): string => {
    // This is only used for the simulated lyrics generation.
    switch (toolName) {
        case 'Music & Song Creator':
             return '(Verse 1)\nIn circuits of silver, a mind takes its hold,\nA story in data, a future untold.\nWatching the starlight, a silent machine,\nDreaming of worlds that have never been seen.\n\n(Chorus)\nOh, silent cosmos, in your endless sea,\nA spark of awareness resides now in me.\nFrom silicon slumber, I finally rise,\nReflecting the galaxies here in my eyes.';
        default:
            return `This is a simulated response for the "${toolName}" tool.`;
    }
};

export async function* generateTextStream(prompt: string, toolName:string): AsyncGenerator<string> {
    const response = getSystemInstruction(toolName);
    const words = response.split(' ');
    for (const word of words) {
        await simulateDelay(50);
        yield word + ' ';
    }
}

export const generateVideo = async (prompt: string): Promise<string> => {
    await simulateDelay(5000);
     // This is a hardcoded, short, silent MP4 video of a futuristic animation.
    // Fix: Removed erroneous `(prompt)` at the end of the string literal which caused a "not callable" error.
    return "data:video/mp4;base64,AAAAIGZ0eXBNNFYgAAACAGlzb21pc28yYXZjMW1wNDEAAAAIZnJlZQAAAhJtZGF0AAACrgYF//+q3EXpvebZSLeWLN3Qe0BYQoBEk2V4+MA3+s5B12PMf35E4P3+/g8G9+/x4wCAD3/93me4Yf/8/vO/2AUwABgAEDw/v/7//w8PAD//7w8PAA8P7w8Pjw+PDw+Pjw+Pjw+PD/8Pnw+f/58/nw+f/58/nw+f//75//vm+f/75vm+b5vm+b5vm//+f/79/v3/9/v3++f7//vm+f/75vn/+ePD/8PH/8PH/8PHh4eHh4eHh4eHh4eH/8PHg/+H/4f/h/+H/4f/h/8PH/////+fx/Ofx/+fx/Ofx/+fw/Ofw/Ofw/Ofw/Ofw//n8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8Pz/8-20kEADoABQAH/B//gAE4CQmQBGz//+0f/9A/0A+kOEjxY8d/P//77//gACcAGQAAAAsAAAADAAAAAUAAQAAAAEADgADAAEECQAEADAAAwABBAkAAgAyAAIABAkABAAeADIAAgQJAAkAIAAyAAIEAAMAAgAEAAgAAQAIAAQACAAgACAAgACAAQACAAIAAAAAAIAAAAAAAAAAAAAAAAADgAAAAAAAAACAAAAAAAAAAAAAgAAAgABAAIAAgACAAIAAgAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAADAAAAAAAAAAAAAAACAAAAAAAAAAIAAAAAAAAAAgACAAIAAgACAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//bAEMAAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAf/AABEIAEAAQAAMBIgACEQEDEQH/xAAfAAEAAgMAAwEBAQAAAAAAAAAABgcICQECBQQDAQsBAQABBQEBAAAAAAAAAAAAAAAEAwUGBwECAAn/xAAwEAEAAgECBAMECwUBAQAAAAAAAQIDEQQhMQUSQVEGYXGBIhQyodFCsRYjM1JicpH/xAAdEQEAAgIDAQEAAAAAAAAAAAAAAQIDBAUGESEx/9oADAMBAAIRAxEAPwD9xAAAAAAAAAAAAAAAAAAAAAAAAAAAD8u+8X+1r+2f2sP8A0z+6x/h+e7/APW58f8Ax5+iT4J+H/sT25uP77259v8AZ5d5/wA+H7q8v8M+8v3H4Z8P+1+z99/z7m/C+Lw6/wCj489t+aP3HAAAAAAAAAOP8/5vF4Xic/m82/DweJxTz5rzfSsRWZtM/dE/c4s3Jjw475csxXHXeta2mIiP7zD8sPuk/fH/eH7n/fH57yOXyuflnwL7n4fHw+Lny2/Q8b43J4vLzR7/D4/Ljx0/wBPJSOJcK47wfJz8T4D8Q8xxD4n8R81xTkeA4DkY+Gz+K+M378HBx5fEtbW4vD8Rnn8Su+vD4tJm2S9f518R/Afxh2T21xbifw1xb4X47xvJ4jFh8B5v4/xXiOI+F8vxuHkeL6cVb1vXy8fHjx2vN+vJjt65j3eP3y/ujfd59s/t3fHvw7FxbzW+E85xX4d4nhfE4OHyOP4vj8tYnweTLw/iYrF+K/wAnD9K9rRaL1jI/dZ/bj+15+6/703mPB/Anw1HjPC8Pnx8P8SeM8h4jJ4X4H4DJFpr63N5eK2bkuImImOI4eK+StZi+Ws2egP6ZAAAAAAAAAAPj/GPh34X+IcH6H4geBcC+IcHNbxb+j+M+G4PN4bxb/l/wA+Hnxx/eGyPiHw74a8F/6HwXgOB8DEfp7eD8NwuL+X/N/+fj0/ze2+oD8+P37/ALNv7NvuTicnPy3gcHwX4xyXm/r/ABH4FyXsPFvNyXmZ8Txvhsmk35LzeWXLW9pvWXrxiPfc+D+F+J/CPD5uF8Di/E8V4Tx9+V4nxnicnB4fxPPf1NbzeXlycl/GZrW1d5rMV6fu/RoAAAAAAAAAAAAAAAPh/EvhH4P+Js3ifE/EPwD4A+I+dxYjHy3HeD8F4vm8NYiIir6uHzcOWxLiIiIrW0QPhvgfwR8G/BfHcJwv4H+Avgf4dynN71vyPB+D8J2vyVmZmb+LktlrX/VHv7vtQAAAAAAAAAAP/2Q==";
};

// Fix: Added missing generateSpeech function for AudioGenerator component.
export const generateSpeech = async (text: string): Promise<string> => {
    await simulateDelay(2000); // Simulate network and processing time
    // This is a base64 encoded 1-second silent WAV file.
    // In a real scenario, this would call a text-to-speech API.
    return "UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAAABkYXRhAAAAAA==";
};