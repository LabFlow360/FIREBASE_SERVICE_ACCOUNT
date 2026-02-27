interface StatusIndicatorProps {
  status: string;
}

export default function StatusIndicator({ status }: StatusIndicatorProps) {
  const color = status === 'delivered' || status === 'picked_up' ? 'green' : status === 'failed' || status === 'cancelled' ? 'red' : 'orange';
  return <span style={{ color }}>{status}</span>;
}
