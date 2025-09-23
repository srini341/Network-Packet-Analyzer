from scapy.all import Ether, IP, TCP
from app.parser import parse_packet

def test_parse_tcp_packet():
    packet = Ether()/IP(src="192.168.0.1", dst="8.8.8.8")/TCP(sport=1234, dport=80)
    result = parse_packet(packet)
    assert result["src_ip"] == "192.168.0.1"
    assert result["dst_ip"] == "8.8.8.8"
    assert result["src_port"] == 1234
    assert result["dst_port"] == 80
