// src/data/workorders.store.js
// ------------------------------------------------------
// In-memory data store for WorkOrderHub.
// This acts as our "database" for the lab.
// Provides CRUD operations and bulk insert support.
// ------------------------------------------------------

import crypto from "crypto";
import { STATUSES } from "../utils/constants.js";

class WorkOrdersStore {
  constructor() {
    this.workorders = []; // In-memory array
  }

  // ------------------------------------------------------
  // Create a new work order
  // ------------------------------------------------------
  create(data) {
    const newWorkOrder = {
      id: crypto.randomUUID(),
      status: STATUSES[0], // NEW
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...data
    };

    this.workorders.push(newWorkOrder);
    return newWorkOrder;
  }

  // ------------------------------------------------------
  // Get all work orders (with optional filters and pagination)
  // ------------------------------------------------------
  findAll(filters = {}, pagination = {}) {
    let results = this.workorders.filter((wo) => {
      for (const key of Object.keys(filters)) {
        if (filters[key] && wo[key] !== filters[key]) {
          return false;
        }
      }
      return true;
    });

    // Apply pagination
    const skip = pagination.skip || 0;
    const limit = pagination.limit || 10;
    const total = results.length;

    results = results.slice(skip, skip + limit);

    return {
      items: results,
      total,
      skip,
      limit
    };
  }

  // ------------------------------------------------------
  // Find a single work order by ID
  // ------------------------------------------------------
  findById(id) {
    return this.workorders.find((wo) => wo.id === id) || null;
  }

  // ------------------------------------------------------
  // Update a work order
  // ------------------------------------------------------
  update(id, updates) {
    const index = this.workorders.findIndex((wo) => wo.id === id);
    if (index === -1) return null;

    const updated = {
      ...this.workorders[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    this.workorders[index] = updated;
    return updated;
  }

  // ------------------------------------------------------
  // Delete a work order
  // ------------------------------------------------------
  delete(id) {
    const index = this.workorders.findIndex((wo) => wo.id === id);
    if (index === -1) return false;

    this.workorders.splice(index, 1);
    return true;
  }

  // ------------------------------------------------------
  // Bulk insert (used for CSV upload)
  // ------------------------------------------------------
  bulkInsert(rows) {
    const inserted = [];

    for (const row of rows) {
      const newWorkOrder = {
        id: crypto.randomUUID(),
        status: STATUSES[0], // NEW
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        ...row
      };

      this.workorders.push(newWorkOrder);
      inserted.push(newWorkOrder);
    }

    return inserted;
  }
}

// Export a singleton instance
export const workOrdersStore = new WorkOrdersStore();