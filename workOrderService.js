// Mock data storage (in-memory)
let workOrders = [
  { id: 1, title: 'Fix server issue', description: 'Server is down', status: 'In Progress', priority: 'High' },
  { id: 2, title: 'Update documentation', description: 'Update user guide', status: 'Completed', priority: 'Medium' },
  { id: 3, title: 'Database migration', description: 'Migrate to new database', status: 'Pending', priority: 'High' },
];

export const createWorkOrder = async (formData) => {
  try {
    const newOrder = {
      id: workOrders.length + 1,
      ...formData,
      createdAt: new Date().toISOString(),
    };
    workOrders.push(newOrder);
    return { success: true, data: newOrder };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getWorkOrders = async () => {
  try {
    return { success: true, data: workOrders };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getWorkOrderById = async (id) => {
  try {
    const order = workOrders.find(wo => wo.id === parseInt(id));
    if (!order) {
      return { success: false, error: 'Work order not found' };
    }
    return { success: true, data: order };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const updateWorkOrder = async (id, formData) => {
  try {
    const index = workOrders.findIndex(wo => wo.id === parseInt(id));
    if (index === -1) {
      return { success: false, error: 'Work order not found' };
    }
    workOrders[index] = { ...workOrders[index], ...formData };
    return { success: true, data: workOrders[index] };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const deleteWorkOrder = async (id) => {
  try {
    const index = workOrders.findIndex(wo => wo.id === parseInt(id));
    if (index === -1) {
      return { success: false, error: 'Work order not found' };
    }
    workOrders.splice(index, 1);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};