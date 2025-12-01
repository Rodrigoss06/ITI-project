// src/database/elastic/elastic.service.ts
import { Injectable, Logger } from '@nestjs/common';
import { ElasticsearchService } from '@nestjs/elasticsearch';

@Injectable()
export class ElasticService {
  private readonly logger = new Logger(ElasticService.name);

  constructor(private readonly es: ElasticsearchService) {}

  /**
   * Indexar un documento
   * @param index nombre del índice (ej: 'projects')
   * @param params { id, document }
   */
  async index(index: string, params: { id: string; document: any }) {
    const { id, document } = params;
    try {
      return await this.es.index({
        index,
        id,
        document,
        // refresh: 'wait_for', // opcional si quieres verlo inmediatamente
      });
    } catch (error) {
      this.logger.error(`Error indexing document in ${index} with id ${id}`, error?.stack || error);
      throw error;
    }
  }

  /**
   * Buscar documentos
   * @param index nombre del índice
   * @param body cuerpo de la query (tal cual se manda a ES)
   */
  async search(index: string, body: any) {
    try {
      // @nestjs/elasticsearch retorna algo como { hits, aggregations, ... }
      const result = await this.es.search({
        index,
        body,
      });
      return result;
    } catch (error) {
      this.logger.error(`Error searching in index ${index}`, error?.stack || error);
      throw error;
    }
  }

  /**
   * Actualizar un documento por id
   * @param index nombre del índice
   * @param id id del documento
   * @param document documento completo o parcial
   */
  async update(index: string, id: string, document: any) {
    try {
      // puedes usar update con 'doc' (parcial) o reindexar completo
      return await this.es.update({
        index,
        id,
        doc: document,
        doc_as_upsert: true, // si no existe, lo crea
      });
    } catch (error) {
      this.logger.error(`Error updating document in ${index} with id ${id}`, error?.stack || error);
      throw error;
    }
  }

  /**
   * Eliminar un documento por id
   * @param index nombre del índice
   * @param id id del documento
   */
  async delete(index: string, id: string) {
    try {
      return await this.es.delete({
        index,
        id,
      });
    } catch (error: any) {
      // Si no existe, puedes decidir ignorar el error
      if (error?.meta?.statusCode === 404) {
        this.logger.warn(`Document not found in ${index} with id ${id} (delete ignored)`);
        return;
      }
      this.logger.error(`Error deleting document in ${index} with id ${id}`, error?.stack || error);
      throw error;
    }
  }
}
