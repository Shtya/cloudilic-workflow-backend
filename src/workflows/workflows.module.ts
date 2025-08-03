// src/workflow/workflow.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm'; 
import { Edge } from 'entities/edge.entity';
import { Node } from 'entities/node.entity';
import { Workflow } from 'entities/workflow.entity';
import { WorkflowService } from './workflows.service';
import { WorkflowController } from './workflows.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Workflow, Node, Edge])],
  providers: [WorkflowService],
  controllers: [WorkflowController],
})
export class WorkflowModule {}