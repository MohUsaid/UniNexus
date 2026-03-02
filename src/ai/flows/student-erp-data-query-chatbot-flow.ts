'use server';
/**
 * @fileOverview This file implements a Genkit flow for an AI chatbot that answers student-specific queries
 *               related to their ERP data (admission status, fee details, hostel allocation, transport route, and FAQs).
 *
 * - studentErpDataQueryChatbot - A wrapper function to invoke the chatbot flow.
 * - StudentErpDataQueryChatbotInput - The input type for the chatbot query.
 * - StudentErpDataQueryChatbotOutput - The return type for the chatbot's answer.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const mockStudentData: Record<string, any> = {
  'student-123': {
    name: 'Bobby',
    admission: { status: 'Approved', message: 'Welcome back Bobby!' },
    fees: {
      tuition: 15000, 
      hostel: 0, 
      transport: 2000, 
      totalOutstanding: 17000,
      details: [
        { type: 'Tuition Fee', amount: 15000, status: 'Paid', dueDate: '2024-08-01' },
        { type: 'Transport Fee', amount: 2000, status: 'Paid', dueDate: '2024-08-01' }
      ]
    },
    hostel: { roomNumber: 'N/A', building: 'N/A', allocationDate: 'N/A' },
    transport: { routeName: 'Route 3 (Gudiyatham)', busNumber: 'BUS-VLR-03', stop: 'Pallikonda', timings: '07:30 AM / 05:30 PM' },
  },
  'student-456': {
    name: 'Mike',
    admission: { status: 'Approved', message: 'Welcome back Mike!' },
    fees: {
      tuition: 16000, 
      hostel: 5000, 
      transport: 0, 
      totalOutstanding: 21000,
      details: [
        { type: 'Tuition Fee', amount: 16000, status: 'Paid', dueDate: '2024-08-01' },
        { type: 'Hostel Fee', amount: 5000, status: 'Pending', dueDate: '2024-09-15' }
      ]
    },
    hostel: { roomNumber: 'G-105', building: 'Hostel B', allocationDate: '2024-07-20' },
    transport: { routeName: 'N/A', busNumber: 'N/A', stop: 'N/A', timings: 'N/A' },
  },
  'student-789': {
    name: 'Sarah',
    admission: { status: 'Approved', message: 'Welcome back Sarah!' },
    fees: {
      tuition: 18000, 
      hostel: 4000, 
      transport: 2500, 
      totalOutstanding: 24500,
      details: [
        { type: 'Tuition Fee', amount: 18000, status: 'Paid', dueDate: '2024-08-01' },
        { type: 'Hostel Fee', amount: 4000, status: 'Paid', dueDate: '2024-08-10' },
        { type: 'Transport Fee', amount: 2500, status: 'Pending', dueDate: '2024-09-20' }
      ]
    },
    hostel: { roomNumber: 'A-102', building: 'Hostel A', allocationDate: '2024-07-15' },
    transport: { routeName: 'Route 1 (Vellore Local)', busNumber: 'BUS-VLR-01', stop: 'Katpadi Junction', timings: '07:00 AM / 06:00 PM' },
  },
};

const mockFAQData: Record<string, string> = {
  'how to apply': 'You can apply online through the admissions portal on our website. Please navigate to the "Admissions" section and follow the instructions.',
  'admission process': 'The admission process involves submitting an online application, uploading required documents, and attending an interview. You will receive updates via email.',
  'payment methods': 'We accept online payments via credit card, debit card, and UPI. Bank transfers are also accepted. Please refer to the fee payment section for details.',
  'contact support': 'For any assistance, please contact our support team at support@uninexus.edu or call us at +91-123-456-7890.',
  'hostel application': 'To apply for hostel accommodation, please fill out the hostel application form available in your student portal after your admission is confirmed.',
};

const StudentErpDataQueryChatbotInputSchema = z.object({
  studentId: z.string().describe('The unique identifier for the student.'),
  query: z.string().describe('The student\'s question to the AI chatbot.'),
});
export type StudentErpDataQueryChatbotInput = z.infer<typeof StudentErpDataQueryChatbotInputSchema>;

const StudentErpDataQueryChatbotOutputSchema = z.object({
  answer: z.string().describe('The AI chatbot\'s answer to the student\'s query.'),
});
export type StudentErpDataQueryChatbotOutput = z.infer<typeof StudentErpDataQueryChatbotOutputSchema>;

const getStudentAdmissionStatus = ai.defineTool(
  {
    name: 'getStudentAdmissionStatus',
    description: 'Retrieves the admission status for a specific student.',
    inputSchema: z.object({
      studentId: z.string().describe('The unique identifier of the student.'),
    }),
    outputSchema: z.object({
      status: z.string().describe('The current admission status (e.g., Approved, Pending Review, Rejected).'),
      message: z.string().describe('A detailed message regarding the admission status.'),
    }),
  },
  async (input) => {
    const data = mockStudentData[input.studentId];
    if (data && data.admission) {
      return data.admission;
    } else {
      return { status: 'Not Found', message: 'Admission data not available for this student.' };
    }
  }
);

const getStudentFeeDetails = ai.defineTool(
  {
    name: 'getStudentFeeDetails',
    description: 'Retrieves detailed fee information for a specific student, including tuition, hostel, transport, and total outstanding amounts.',
    inputSchema: z.object({
      studentId: z.string().describe('The unique identifier of the student.'),
    }),
    outputSchema: z.object({
      tuition: z.number().describe('Tuition fee amount.'),
      hostel: z.number().describe('Hostel fee amount.'),
      transport: z.number().describe('Transport fee amount.'),
      totalOutstanding: z.number().describe('Total outstanding fee amount.'),
      details: z.array(z.object({
        type: z.string(),
        amount: z.number(),
        status: z.string(),
        dueDate: z.string().optional(),
      })).optional().describe('Detailed breakdown of fees.'),
    }),
  },
  async (input) => {
    const data = mockStudentData[input.studentId];
    if (data && data.fees) {
      return data.fees;
    } else {
      return { tuition: 0, hostel: 0, transport: 0, totalOutstanding: 0, details: [] };
    }
  }
);

const getStudentHostelAllocation = ai.defineTool(
  {
    name: 'getStudentHostelAllocation',
    description: 'Retrieves hostel allocation details for a specific student.',
    inputSchema: z.object({
      studentId: z.string().describe('The unique identifier of the student.'),
    }),
    outputSchema: z.object({
      roomNumber: z.string().describe('The allocated room number.'),
      building: z.string().describe('The building name of the hostel.'),
      allocationDate: z.string().describe('The date of hostel allocation.'),
    }),
  },
  async (input) => {
    const data = mockStudentData[input.studentId];
    if (data && data.hostel && data.hostel.roomNumber !== 'N/A') {
      return data.hostel;
    } else {
      return { roomNumber: 'Not Allocated', building: 'Day Scholar', allocationDate: 'N/A' };
    }
  }
);

const getStudentTransportRoute = ai.defineTool(
  {
    name: 'getStudentTransportRoute',
    description: 'Retrieves transport route details for a specific student.',
    inputSchema: z.object({
      studentId: z.string().describe('The unique identifier of the student.'),
    }),
    outputSchema: z.object({
      routeName: z.string().describe('The name of the assigned transport route.'),
      busNumber: z.string().describe('The bus number for the route.'),
      stop: z.string().describe('The designated bus stop.'),
      timings: z.string().describe('The pick-up and drop-off timings.'),
    }),
  },
  async (input) => {
    const data = mockStudentData[input.studentId];
    if (data && data.transport && data.transport.routeName !== 'N/A') {
      return data.transport;
    } else {
      return { routeName: 'None', busNumber: 'N/A', stop: 'Private Commute', timings: 'N/A' };
    }
  }
);

const getFAQAnswer = ai.defineTool(
  {
    name: 'getFAQAnswer',
    description: 'Provides answers to common frequently asked questions (FAQs). Use this if the query is general and not specific to a student\'s personal data.',
    inputSchema: z.object({
      question: z.string().describe('The FAQ question to find an answer for.'),
    }),
    outputSchema: z.object({
      answer: z.string().describe('The answer to the FAQ.'),
    }),
  },
  async (input) => {
    const normalizedQuery = input.question.toLowerCase();
    for (const key in mockFAQData) {
      if (normalizedQuery.includes(key)) {
        return { answer: mockFAQData[key] };
      }
    }
    return { answer: 'I\'m sorry, I could not find an answer to that specific FAQ.' };
  }
);

const studentErpDataQueryChatbotPrompt = ai.definePrompt({
  name: 'studentErpDataQueryChatbotPrompt',
  input: { schema: StudentErpDataQueryChatbotInputSchema },
  output: { schema: StudentErpDataQueryChatbotOutputSchema },
  tools: [
    getStudentAdmissionStatus,
    getStudentFeeDetails,
    getStudentHostelAllocation,
    getStudentTransportRoute,
    getFAQAnswer,
  ],
  prompt: `You are UniNexus AI, an intelligent assistant for a Student ERP platform in the Vellore/Ranipet region. Your goal is to provide accurate, real-time answers to student queries. All currency values mentioned must be in Indian Rupees (₹).

The student\'s unique ID is: {{{studentId}}}

Carefully analyze the student\'s query and use the available tools to fetch relevant information. If the query asks for personal student data (like admission status, fees, hostel, or transport), always use the appropriate tool with the provided student ID. If the query is a general question, use the 'getFAQAnswer' tool.

If a student like Bobby asks about hostel, and he is a day scholar, the tools will return 'Not Allocated' or 'Day Scholar'. Be polite and clear about it. Similarly, if Mike asks about transport and uses private commute, the tools will reflect that.

If you use a tool and no relevant data is found for the student, or if an FAQ cannot be answered, inform the student politely and suggest they contact support or check their portal for more information.

Be concise and direct in your answers. Do not make up information. If you cannot find information using the tools, state that you don't have the information.

Student's Query: {{{query}}}`,
});

const studentErpDataQueryChatbotFlow = ai.defineFlow(
  {
    name: 'studentErpDataQueryChatbotFlow',
    inputSchema: StudentErpDataQueryChatbotInputSchema,
    outputSchema: StudentErpDataQueryChatbotOutputSchema,
  },
  async (input) => {
    const { output } = await studentErpDataQueryChatbotPrompt(input);
    return output!;
  }
);

export async function studentErpDataQueryChatbot(
  input: StudentErpDataQueryChatbotInput
): Promise<StudentErpDataQueryChatbotOutput> {
  return studentErpDataQueryChatbotFlow(input);
}