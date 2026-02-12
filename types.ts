
export enum Step {
  Welcome = 'welcome',
  Opening = 'opening',
  Memories = 'memories',
  AIPoem = 'aipoem',
  Proposal = 'proposal',
  Accepted = 'accepted'
}

export interface Memory {
  id: number;
  text: string;
  image: string;
}
