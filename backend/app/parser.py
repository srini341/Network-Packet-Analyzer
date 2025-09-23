from scapy.all import Packet

def parse_packet(packet: Packet) -> dict:
    """
    Parse a Scapy packet into structured protocol data.
    """
    parsed = {
        "timestamp": packet.time,
        "summary": packet.summary(),
    }

    if packet.haslayer("IP"):
        ip_layer = packet["IP"]
        parsed.update({
            "src_ip": ip_layer.src,
            "dst_ip": ip_layer.dst,
            "protocol": ip_layer.proto
        })

    if packet.haslayer("TCP"):
        tcp_layer = packet["TCP"]
        parsed.update({
            "src_port": tcp_layer.sport,
            "dst_port": tcp_layer.dport
        })

    if packet.haslayer("UDP"):
        udp_layer = packet["UDP"]
        parsed.update({
            "src_port": udp_layer.sport,
            "dst_port": udp_layer.dport
        })

    return parsed
