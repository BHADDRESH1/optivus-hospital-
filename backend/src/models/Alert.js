import mongoose from 'mongoose';

const alertSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, trim: true },
    equipment: { type: String, required: true, trim: true },
    equipmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Equipment' },
    issue: { type: String, required: true, trim: true },
    daysOverdue: { type: Number, default: 0 },
    level: { 
      type: String, 
      enum: ['Technician', 'Supervisor', 'Vendor', 'Management'],
      default: 'Technician'
    },
    escalatedTo: { type: String, trim: true },
    escalatedToId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    status: { 
      type: String, 
      enum: ['Active', 'Resolved', 'Acknowledged'],
      default: 'Active'
    },
    priority: { 
      type: String, 
      enum: ['Low', 'Medium', 'High', 'Critical'],
      default: 'High'
    },
    resolvedAt: { type: Date },
    resolvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    resolutionNotes: { type: String, trim: true },
    taskId: { type: mongoose.Schema.Types.ObjectId, ref: 'Task' },
  },
  { timestamps: true }
);

alertSchema.index({ equipmentId: 1 });
alertSchema.index({ status: 1 });
alertSchema.index({ level: 1 });
alertSchema.index({ priority: 1 });

export default mongoose.model('Alert', alertSchema);

