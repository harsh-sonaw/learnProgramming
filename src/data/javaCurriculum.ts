import { CourseModule } from '../types';

export const JAVA_EXTRA_MODULES: CourseModule[] = [
  {
    id: 'java-mod-1',
    trackId: 'java',
    title: 'Java Fundamentals',
    description: 'Learn the basics of Java: classes, methods, and syntax.',
    iconName: 'Code',
    exercises: [
      {
        id: 'java-ex-1',
        trackId: 'java',
        moduleId: 'java-mod-1',
        moduleTitle: 'Java Fundamentals',
        title: 'Hello World',
        difficulty: 'Beginner',
        xpReward: 10,
        description: 'Write a Java class that prints "Hello, World!" to the console.',
        instructions: [
          'Create a class named `Solution`.',
          'Add a `public static void main(String[] args)` method.',
          'Use `System.out.println("Hello, World!");` to print the message.'
        ],
        examples: [{ input: 'Run Solution.main', output: 'Hello, World!' }],
        starterCode: 'public class Solution {\n  public static void main(String[] args) {\n    // Your code here\n  }\n}',
        solutionCode: 'public class Solution {\n  public static void main(String[] args) {\n    System.out.println("Hello, World!");\n  }\n}',
        hints: ['Add the print statement inside the main method.'],
        testCases: [
          {
            id: 'java-tc-1',
            description: 'Prints correct message',
            inputDescription: 'Run the Solution main method',
            expectedOutputDescription: 'Hello, World!',
            expectedValue: 'Hello, World!'
          }
        ]
      }
    ]
  }
];
