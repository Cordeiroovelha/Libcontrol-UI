package br.edu.ifsp.web2.bibliotecacontrol.repository.projection;

import br.edu.ifsp.web2.bibliotecacontrol.domain.model.Category;

public record ReviewTypeStatistic(
				Category category,
				Long total) {

}
