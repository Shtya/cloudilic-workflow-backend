// src/node/node.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Workflow } from './workflow.entity';
 
@Entity()
export class Node {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  type: 'inputNode' | 'ragNode' | 'outputNode';

  @Column('json')
  position: { x: number; y: number };

  @Column('json', { nullable: true })
  data: {
    question?: string;
    fileName?: string;
    pdfText?: string;
    output?: string;
  };

  @ManyToOne(() => Workflow, workflow => workflow.nodes)
  workflow: Workflow;
}