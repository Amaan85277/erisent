import type { PhotoName } from '@/components/ui/Photo'

export interface Solution {
  id: string
  title: string
  description: string
  photo: PhotoName
  /** Cut-out photos are shown whole instead of being cropped to fill the frame. */
  showWhole?: boolean
}

export const solutions: Solution[] = [
  {
    id: 'lt-panels',
    title: 'LT Panels',
    description:
      'Low Tension panels designed for efficient power distribution and control in industrial settings. Built to handle standard voltage requirements with robust protection mechanisms.',
    photo: 'lt-panel',
  },
  {
    id: 'mcc-pcc',
    title: 'MCC / PCC',
    description:
      'Motor Control Centers and Power Control Centers providing centralized control and monitoring for multiple motors and electrical equipment in industrial facilities.',
    photo: 'mcc-pcc-panel',
  },
  {
    id: 'plc-control-panels',
    title: 'PLC Control Panels',
    description:
      'Programmable Logic Controller panels with advanced automation capabilities. Customized solutions for process control, monitoring, and industrial automation.',
    photo: 'plc-panel',
  },
  {
    id: 'apfc-panels',
    title: 'APFC Panels',
    description:
      'Automatic Power Factor Correction panels designed to optimize power factor, reduce energy consumption, and improve overall electrical system efficiency.',
    photo: 'apfc-panel',
    showWhole: true,
  },
  {
    id: 'distribution-boards',
    title: 'Distribution Boards',
    description:
      'Comprehensive distribution boards for safe and organized electrical distribution. Available in various configurations to meet specific project requirements.',
    photo: 'distribution-boards',
  },
  {
    id: 'custom-control-panels',
    title: 'Custom Control Panels',
    description:
      'Bespoke control panel solutions tailored to your unique requirements. From design to manufacturing, we create panels that perfectly fit your application needs.',
    photo: 'custom-control-panel',
  },
]
