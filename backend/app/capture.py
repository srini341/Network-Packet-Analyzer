from scapy.all import sniff, rdpcap, Packet
from typing import List, Callable

def capture_live(interface: str, packet_count: int = 100, callback: Callable[[Packet], None] = None):
    """
    Capture packets live from a network interface.
    """
    print(f"Capturing {packet_count} packets on interface {interface}...")
    sniff(iface=interface, prn=callback, count=packet_count)

def capture_from_pcap(file_path: str) -> List[Packet]:
    """
    Read packets from a pcap file.
    """
    print(f"Reading packets from {file_path}...")
    return rdpcap(file_path)
