#!/bin/sh
mkdir -p /var/log/day3
tcpdump -i any -w /var/log/day3/capture.pcap
