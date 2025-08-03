// src/workflow/workflow.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Node } from './node.entity';
import { Edge } from './edge.entity';


@Entity()
export class Workflow {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ default: 'Untitled Workflow' })
  name: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
  updatedAt: Date;

  @OneToMany(() => Node, node => node.workflow, { cascade: true })
  nodes: Node[];

  @OneToMany(() => Edge, edge => edge.workflow, { cascade: true })
  edges: Edge[];
}