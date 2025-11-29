// Command to add a note to a budget
export class AddNoteToBudgetCommand{
    constructor(
        public readonly budgetId: string,
        public readonly noteContent: string,
        public readonly userId: string,
        public readonly timestamp?: Date
    ){
        this.timestamp = timestamp || new Date();
    }
}