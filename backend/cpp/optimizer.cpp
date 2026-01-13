#include <limits>
#include <algorithm>
#include <iostream>

extern "C" {
    struct __attribute__((packed)) Node {
        int id;
        double carbon_intensity;
        double latency_ms;
    };

    int find_optimal_node(Node* nodes, int count, double alpha, double beta) {
        if (count <= 0) return -1;

        // 1. Find Min/Max to normalize the data
        double min_c = nodes[0].carbon_intensity, max_c = nodes[0].carbon_intensity;
        double min_l = nodes[0].latency_ms, max_l = nodes[0].latency_ms;

        for (int i = 1; i < count; ++i) {
            if (nodes[i].carbon_intensity < min_c) min_c = nodes[i].carbon_intensity;
            if (nodes[i].carbon_intensity > max_c) max_c = nodes[i].carbon_intensity;
            if (nodes[i].latency_ms < min_l) min_l = nodes[i].latency_ms;
            if (nodes[i].latency_ms > max_l) max_l = nodes[i].latency_ms;
        }

        int best_node_id = -1;
        double min_score = std::numeric_limits<double>::max();

        for (int i = 0; i < count; ++i) {
            // 2. Normalize values to 0.0 - 1.0 range
            // Avoid division by zero if all nodes have same value
            double norm_carbon = (max_c != min_c) ? (nodes[i].carbon_intensity - min_c) / (max_c - min_c) : 0;
            double norm_latency = (max_l != min_l) ? (nodes[i].latency_ms - min_l) / (max_l - min_l) : 0;

            // 3. Balanced weighted score
            double current_score = (norm_carbon * alpha) + (norm_latency * beta);

            if (current_score < min_score) {
                min_score = current_score;
                best_node_id = nodes[i].id;
            }
        }
        return best_node_id;
    }
}