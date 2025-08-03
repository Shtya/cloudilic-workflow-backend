// src/workflow/workflow.controller.ts
import { Controller, Get, Post, Body, Param, Delete, Put } from '@nestjs/common';
import { Workflow } from 'entities/workflow.entity';
import { WorkflowService } from './workflows.service';
 

@Controller('workflow')
export class WorkflowController {
  constructor(private readonly workflowService: WorkflowService) {}

  @Post()
  async create(): Promise<Workflow> {
    return this.workflowService.createWorkflow();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Workflow> {
    return this.workflowService.getWorkflow(id);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() body: { nodes: any[]; edges: any[] },
  ): Promise<Workflow> {
    return this.workflowService.saveWorkflow(id, body.nodes, body.edges);
  }

  @Delete(':id')
  async remove(@Param('id') id: string): Promise<void> {
    return this.workflowService.deleteWorkflow(id);
  }

  @Post(':id/reset')
  async reset(@Param('id') id: string): Promise<Workflow> {
    return this.workflowService.resetWorkflow(id);
  }
}