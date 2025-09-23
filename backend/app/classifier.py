def classify_packet(parsed_packet: dict) -> str:
    """
    Dummy classifier: Replace with ML model later.
    """
    # Just a stub for now — could use a trained scikit-learn model
    if parsed_packet.get("protocol") == 6:
        return "HTTP" if parsed_packet.get("dst_port") == 80 else "TCP"
    elif parsed_packet.get("protocol") == 17:
        return "DNS" if parsed_packet.get("dst_port") == 53 else "UDP"
    return "Unknown"
