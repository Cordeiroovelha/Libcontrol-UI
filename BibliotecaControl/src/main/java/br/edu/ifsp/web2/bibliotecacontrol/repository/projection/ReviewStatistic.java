package br.edu.ifsp.web2.bibliotecacontrol.repository.projection;

import java.util.List;

public record ReviewStatistic(
				Long totalReviews,
				List<ReviewTypeStatistic> byCategory,
				List<ReviewRateStatistic> byRate) {

	public ReviewStatistic(Long totalReviews, List<ReviewTypeStatistic> byCategory) {
		this(totalReviews, byCategory, List.of());
	}
}
