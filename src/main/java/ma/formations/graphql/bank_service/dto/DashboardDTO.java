package ma.formations.graphql.bank_service.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DashboardDTO {
    private String rib;
    private BigDecimal solde;
    private List<OperationDTO> operations;
    private List<BankAccountDTO> bankAccounts;
}

