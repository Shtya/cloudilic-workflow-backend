// src/edge/edge.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Workflow } from './workflow.entity';
 
@Entity()
export class Edge {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  source: string;

  @Column()
  target: string;

  @Column('json', { nullable: true })
  markerEnd?: {
    type: string;
  };

  @Column('json', { nullable: true })
  style?: {
    stroke: string;
    strokeWidth: number;
  };

  @Column({ default: false })
  animated: boolean;

  @ManyToOne(() => Workflow, workflow => workflow.edges)
  workflow: Workflow;
}