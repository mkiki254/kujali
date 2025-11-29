import { FunctionHandler } from '@iote/cqrs'

// Command handler interface
export interface ICommandHandler<Tcommand>{
    execute(command: Tcommand): Promise<void>;
}

// Returning result after successfully adding a note
export interface AddNoteToBudgetResult{
    noteId: string;
    budgetId: string;
    createdAt: Date;
    success: boolean;
}

// Adding notes to budgets
export class AddNoteToBudgetHandler
    extends FunctionHandler<AddNoteToBudgetCommand, AddNoteToBudgetResult>
    implements ICommandHandler<AddNoteToBudgetCommand>
    {
        // Executes the command to add a note to a budget
        public async execute(command: AddNoteToBudgetCommand): Promise<AddNoteToBudgetResult> {
            // checking for empty or whitespace-only content
            if (!command.noteContent || command.noteContent.trim().length === 0){
                throw new Error('Note content cannot be empty');
            }

            // Ensuring budgetId is provided
            if(!command.budgetId || command.budgetId.trim().length === 0){
                throw new Error("User ID is required");
            }

            // Getting the repository from the handler toolkit
            const repository = this.getRepository();

            // Preparing the note data
            const noteData = {
                id: this.generateNoteId(),
                budgetId: command.budgetId,
                content: command.noteContent.trim(),
                authorId: command.UserId,
                createdAt: command.timestamp || new Date(),
                updatedAt: new Date()
            };

            // Enabling the note to persist 
            await repository.addNote(noteData);

            // Returning success result
            return {
                noteId: noteData.id,
                budgetId: command.budgetId,
                createdAt: noteData.createdAt,
                success: true
            };

            // Generating a unique ID for the note
            private generateNoteId(): string {
                return note_${Date.now()}_${Math.random().toString(36).substr(2, 9)};
            }

            // Getting the repository from the handler's execution context
            private getRepository(): any {
                return this.tools?.getRepository ? this.tools.getRepository() : null;
            }
        }
    }