// src/workflow/workflow.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Edge } from 'entities/edge.entity';
import { Node } from 'entities/node.entity';
import { Workflow } from 'entities/workflow.entity';
import { Repository } from 'typeorm'; 

@Injectable()
export class WorkflowService {
  constructor(
    @InjectRepository(Workflow)
    private workflowRepository: Repository<Workflow>,
    @InjectRepository(Node)
    private nodeRepository: Repository<Node>,
    @InjectRepository(Edge)
    private edgeRepository: Repository<Edge>,
  ) {}

  async createWorkflow(): Promise<Workflow> {
    const workflow = this.workflowRepository.create();
    return this.workflowRepository.save(workflow);
  }

  async getWorkflow(id: string): Promise<Workflow> {
    const workflow = await this.workflowRepository.findOne({
      where: { id },
      relations: ['nodes', 'edges'],
    });
    if (!workflow) {
      throw new NotFoundException(`Workflow with ID ${id} not found`);
    }
    return workflow;
  }

  async saveWorkflow(id: string, nodes: any[], edges: any[]): Promise<Workflow> {
    const workflow = await this.getWorkflow(id);
    
    // Clear existing nodes and edges
    await this.nodeRepository.delete({ workflow: { id } });
    await this.edgeRepository.delete({ workflow: { id } });

    // Create new nodes
    const newNodes = nodes.map(node => {
      const newNode = this.nodeRepository.create({
        type: node.type,
        position: node.position,
        data: node.data,
        workflow,
      });
      return newNode;
    });
    await this.nodeRepository.save(newNodes);

    // Create new edges
    const newEdges = edges.map(edge => {
      const newEdge = this.edgeRepository.create({
        source: edge.source,
        target: edge.target,
        markerEnd: edge.markerEnd,
        style: edge.style,
        animated: edge.animated,
        workflow,
      });
      return newEdge;
    });
    await this.edgeRepository.save(newEdges);

    return this.getWorkflow(id);
  }

  async resetWorkflow(id: string): Promise<Workflow> {
    const workflow = await this.getWorkflow(id);
    await this.nodeRepository.delete({ workflow: { id } });
    await this.edgeRepository.delete({ workflow: { id } });
    return this.getWorkflow(id);
  }

  async deleteWorkflow(id: string): Promise<void> {
    await this.workflowRepository.delete(id);
  }
}